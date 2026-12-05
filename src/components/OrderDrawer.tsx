import {
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CATATUMBO_INFO, formatCOP } from '../data/catatumboCatalog';
import {
  callAppsScriptGet,
  findClientsByQuery,
  generateOrderCode,
  normalizeQuery,
} from '../services/portalStore';
import type {
  CartItem,
  ClientPlan,
  DailyMenu,
  OrderReservation,
  PaymentMethod,
} from '../types/catatumbo';

interface BowlDraft {
  base: string;
  protein: string;
  manualExtraProtein: boolean;
  extraProteinName: string;
  sides: string[];
  saladToppings: string[];
  includeSoup: boolean;
  includeJuice: boolean;
  useBonusProtein: boolean;
}

interface OrderDrawerProps {
  open: boolean;
  initialWithPlan: boolean;
  onClose: () => void;
  dailyMenu: DailyMenu;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  activePlan: ClientPlan | null;
  clients: ClientPlan[];
  orders: OrderReservation[];
  appsScriptUrl: string;
  bbvaKey: string;
  nequiNumber: string;
  showBbvaToClient: boolean;
  showNequiToClient: boolean;
  onSubmitOrder: (order: OrderReservation, matchedPlan: ClientPlan | null) => Promise<void>;
  onViewOrderQueue: () => void;
}

const DELIVERY_TIMES = [
  '11:30 a.m.',
  '12:00 p.m.',
  '12:30 p.m.',
  '1:00 p.m.',
  '1:30 p.m.',
  '2:00 p.m.',
  '2:30 p.m.',
  '3:00 p.m.',
  'Lo antes posible',
];

function createDefaultBowl(dailyMenu: DailyMenu): BowlDraft {
  return {
    base: dailyMenu.bases[0] ?? '',
    protein: dailyMenu.proteins[0] ?? '',
    manualExtraProtein: false,
    extraProteinName: dailyMenu.proteins[1] ?? dailyMenu.proteins[0] ?? '',
    sides: dailyMenu.sides.slice(0, 2),
    saladToppings: dailyMenu.salads.slice(0, 2),
    includeSoup: true,
    includeJuice: true,
    useBonusProtein: false,
  };
}

export function OrderDrawer({
  open,
  initialWithPlan,
  onClose,
  dailyMenu,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  activePlan,
  clients,
  orders,
  appsScriptUrl,
  bbvaKey,
  nequiNumber,
  showBbvaToClient,
  showNequiToClient,
  onSubmitOrder,
  onViewOrderQueue,
}: OrderDrawerProps) {
  const [usePlanMode, setUsePlanMode] = useState<boolean>(
    initialWithPlan || Boolean(activePlan),
  );

  // Multi-order bowls array (1 to N)
  const [bowls, setBowls] = useState<BowlDraft[]>(() => [createDefaultBowl(dailyMenu)]);

  // Plan cross-check & customer delivery fields
  const [planCardCode, setPlanCardCode] = useState<string>(activePlan?.cardCode ?? '');
  const [verifiedPlan, setVerifiedPlan] = useState<ClientPlan | null>(activePlan);
  const [planLookupMsg, setPlanLookupMsg] = useState<string>('');
  const [checkingPlan, setCheckingPlan] = useState<boolean>(false);

  const [customerName, setCustomerName] = useState<string>(activePlan?.name ?? '');
  const [customerPhone, setCustomerPhone] = useState<string>(activePlan?.phone ?? '');
  const [deliveryAddress, setDeliveryAddress] = useState<string>(activePlan?.address ?? '');
  const [showAddressSuggestions, setShowAddressSuggestions] = useState<boolean>(false);
  const [deliveryTime, setDeliveryTime] = useState<string>('12:30 p.m.');
  const [notes, setNotes] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderReservation | null>(null);
  const [copiedPaymentKey, setCopiedPaymentKey] = useState<'bbva' | 'nequi' | null>(null);

  useEffect(() => {
    if (open) {
      setBowls((prev) =>
        prev.map((b) => {
          const validSides = b.sides.filter((s) => dailyMenu.sides.includes(s));
          const validToppings = b.saladToppings.filter((t) => dailyMenu.salads.includes(t));
          return {
            ...b,
            base: b.base && dailyMenu.bases.includes(b.base) ? b.base : dailyMenu.bases[0] ?? '',
            protein:
              b.protein && dailyMenu.proteins.includes(b.protein)
                ? b.protein
                : dailyMenu.proteins[0] ?? '',
            extraProteinName:
              b.extraProteinName && dailyMenu.proteins.includes(b.extraProteinName)
                ? b.extraProteinName
                : dailyMenu.proteins[1] ?? dailyMenu.proteins[0] ?? '',
            sides: validSides.length > 0 ? validSides : dailyMenu.sides.slice(0, 2),
            saladToppings:
              validToppings.length > 0 ? validToppings : dailyMenu.salads.slice(0, 2),
          };
        }),
      );

      if (activePlan) {
        setUsePlanMode(true);
        setVerifiedPlan(activePlan);
        setPlanCardCode(activePlan.cardCode);
        setCustomerName(activePlan.name);
        setCustomerPhone(activePlan.phone);
        if (activePlan.address) setDeliveryAddress(activePlan.address);
      } else {
        setUsePlanMode(initialWithPlan);
      }
    }
  }, [open, initialWithPlan, activePlan, dailyMenu]);

  if (!open) return null;

  // Build unique address suggestions from admin-registered clients + saved delivery orders
  const registeredAddresses = (() => {
    const seen = new Set<string>();
    const list: { address: string; label: string; source: 'Cliente registrado' | 'Domicilio previo' }[] =
      [];

    clients.forEach((c) => {
      const addr = (c.address || '').trim();
      if (addr && !seen.has(normalizeQuery(addr))) {
        seen.add(normalizeQuery(addr));
        list.push({ address: addr, label: c.name, source: 'Cliente registrado' });
      }
    });

    orders.forEach((o) => {
      const addr = (o.deliveryAddress || '').trim();
      if (addr && !seen.has(normalizeQuery(addr))) {
        seen.add(normalizeQuery(addr));
        list.push({ address: addr, label: o.customerName, source: 'Domicilio previo' });
      }
    });

    return list;
  })();

  const addrQuery = normalizeQuery(deliveryAddress);
  const matchingAddresses = registeredAddresses.filter((entry) => {
    if (!addrQuery) return true;
    return (
      normalizeQuery(entry.address).includes(addrQuery) ||
      normalizeQuery(entry.label).includes(addrQuery)
    );
  });

  const maxSides = usePlanMode ? 3 : 2;
  const anyBowlUsesFreeBonus = bowls.some((b) => b.useBonusProtein);

  const setOrderQuantity = (nextQtyRaw: number) => {
    const nextQty = Math.max(1, Math.min(30, Math.floor(nextQtyRaw) || 1));
    setBowls((prev) => {
      if (nextQty === prev.length) return prev;
      if (nextQty < prev.length) return prev.slice(0, nextQty);
      const extras: BowlDraft[] = [];
      for (let i = prev.length; i < nextQty; i++) {
        extras.push(createDefaultBowl(dailyMenu));
      }
      return [...prev, ...extras];
    });
  };

  const updateBowl = (index: number, updater: (prev: BowlDraft) => BowlDraft) => {
    setBowls((prev) => prev.map((b, i) => (i === index ? updater(b) : b)));
  };

  const repeatPreviousBowl = (index: number) => {
    if (index <= 0) return;
    setBowls((prev) => {
      const source = prev[index - 1];
      if (!source) return prev;
      // Only 1 bowl per plan can claim the free bonus protein; if previous used it, copy as normal protein (or let user toggle)
      const cloned: BowlDraft = {
        ...source,
        sides: [...source.sides],
        saladToppings: [...source.saladToppings],
        useBonusProtein: false,
      };
      return prev.map((b, i) => (i === index ? cloned : b));
    });
  };

  const toggleSide = (index: number, item: string) => {
    updateBowl(index, (b) => {
      if (b.sides.includes(item)) {
        return { ...b, sides: b.sides.filter((s) => s !== item) };
      }
      const next = b.sides.length >= maxSides ? [...b.sides.slice(1), item] : [...b.sides, item];
      return { ...b, sides: next };
    });
  };

  const toggleTopping = (index: number, item: string) => {
    updateBowl(index, (b) => ({
      ...b,
      saladToppings: b.saladToppings.includes(item)
        ? b.saladToppings.filter((t) => t !== item)
        : [...b.saladToppings, item],
    }));
  };

  const handleToggleFreeBonus = (index: number, checked: boolean) => {
    setBowls((prev) =>
      prev.map((b, i) => {
        if (i !== index) {
          return checked ? { ...b, useBonusProtein: false } : b;
        }
        return {
          ...b,
          useBonusProtein: checked,
          manualExtraProtein: checked ? false : b.manualExtraProtein,
        };
      }),
    );
  };

  const getBowlUnitPrice = (b: BowlDraft): number => {
    if (usePlanMode) {
      return b.manualExtraProtein ? CATATUMBO_INFO.extraProteinPrice : 0;
    }
    return b.manualExtraProtein
      ? CATATUMBO_INFO.bowlStandardPrice + CATATUMBO_INFO.extraProteinPrice
      : CATATUMBO_INFO.bowlStandardPrice;
  };

  const handleVerifyPlanCode = async (overrideCode?: string) => {
    const q = (overrideCode ?? planCardCode).trim();
    if (!q) {
      setVerifiedPlan(null);
      setPlanLookupMsg('Ingresa tu código único (ej. CAT-1235-TRE) o número.');
      return;
    }

    setCheckingPlan(true);
    setPlanLookupMsg('');
    let found: ClientPlan | null = findClientsByQuery(clients, q)[0] ?? null;

    if (!found && appsScriptUrl.trim()) {
      const res = await callAppsScriptGet(appsScriptUrl, 'lookupPlan', { query: q });
      if (res.ok && res.data && typeof res.data === 'object') {
        const remote = res.data as { ok?: boolean; clients?: ClientPlan[] };
        if (remote.ok && Array.isArray(remote.clients) && remote.clients[0]) {
          found = remote.clients[0];
        }
      }
    }

    setCheckingPlan(false);

    if (!found) {
      setVerifiedPlan(null);
      setPlanLookupMsg('No encontramos un plan con ese código o número.');
      return;
    }

    setVerifiedPlan(found);
    setPlanCardCode(found.cardCode);
    if (!customerName.trim()) setCustomerName(found.name);
    if (!customerPhone.trim()) setCustomerPhone(found.phone);
    if (!deliveryAddress.trim() && found.address) setDeliveryAddress(found.address);
    if (found.remainingLunches <= 0) {
      setPlanLookupMsg('Este plan tiene 0 almuerzos disponibles. Puedes pedir Sin Plan.');
    }
  };

  const buildBowlCartItem = (b: BowlDraft, idx: number): CartItem => {
    const soup = dailyMenu.soupOrCream[0] || 'Crema del día';
    const juice = dailyMenu.juices[0] || 'Jugo del día';
    const chosenBase = b.base || dailyMenu.bases[0] || 'Arroz blanco 🍚';
    const primaryProtein = b.protein || dailyMenu.proteins[0] || 'Proteína del día';
    const hasExtra = (usePlanMode && b.useBonusProtein) || b.manualExtraProtein;
    const chosenExtra = b.extraProteinName || dailyMenu.proteins[1] || primaryProtein;
    const chosenProteins = hasExtra ? [primaryProtein, chosenExtra] : [primaryProtein];
    const chosenSides = b.sides.length > 0 ? b.sides : dailyMenu.sides.slice(0, maxSides);
    const chosenToppings =
      b.saladToppings.length > 0 ? b.saladToppings : dailyMenu.salads.slice(0, 2);

    const price = getBowlUnitPrice(b);
    const soupText = b.includeSoup ? `🥣 ${soup}` : 'Sin sopa';
    const juiceText = b.includeJuice ? `🥤 ${juice}` : 'Sin jugo';
    const extraLabel =
      usePlanMode && b.useBonusProtein
        ? ' + Proteína extra gratis (Plan)'
        : b.manualExtraProtein
          ? ` + Proteína extra (${chosenExtra})`
          : '';

    return {
      id: `bowl-${Date.now()}-${idx}`,
      name: usePlanMode
        ? `Almuerzo #${idx + 1} · Plan (3 acomp.)${extraLabel}`
        : `Almuerzo #${idx + 1} · ${b.manualExtraProtein ? 'Bowl con proteína extra' : 'Bowl Tradicional'}`,
      quantity: 1,
      unitPrice: price,
      isCoveredByPlan: usePlanMode,
      details: `Base: ${chosenBase} · Proteína: ${chosenProteins.join(' + ')} · Acompañamientos (${chosenSides.length}): ${chosenSides.join(', ')} · Ensalada: ${chosenToppings.join(', ')} · ${soupText} · ${juiceText}`,
      bowlSelection: {
        variant: !usePlanMode && b.manualExtraProtein ? 'premium' : 'tradicional',
        usingPlan: usePlanMode,
        base: chosenBase,
        proteins: chosenProteins,
        sides: chosenSides,
        saladToppings: chosenToppings,
        soupOrCream: b.includeSoup ? soup : 'Sin sopa',
        juice: b.includeJuice ? juice : 'Sin jugo',
        useBonusProtein: usePlanMode && b.useBonusProtein,
        manualExtraProtein: b.manualExtraProtein,
        extraProteinName: hasExtra ? chosenExtra : undefined,
      },
    };
  };

  const extraItemsTotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const bowlsTotalCOP = bowls.reduce((sum, b) => sum + getBowlUnitPrice(b), 0);
  const totalCOP = extraItemsTotal + bowlsTotalCOP;

  const planInsufficient =
    usePlanMode && verifiedPlan !== null && bowls.length > verifiedPlan.remainingLunches;

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (usePlanMode && (!verifiedPlan || verifiedPlan.remainingLunches <= 0)) {
      await handleVerifyPlanCode();
      return;
    }

    if (planInsufficient) {
      setPlanLookupMsg(
        `Tu plan tiene ${verifiedPlan?.remainingLunches ?? 0} almuerzos disponibles y estás pidiendo ${bowls.length}.`,
      );
      return;
    }

    const bowlItems = bowls.map((b, idx) => buildBowlCartItem(b, idx));
    const finalItems: CartItem[] = [...bowlItems, ...items];
    if (finalItems.length === 0) return;

    setSubmitting(true);
    const activeMethod: PaymentMethod = usePlanMode ? 'plan_tiquetera' : 'solicitud_domicilio';

    const order: OrderReservation = {
      id: `ord-${Date.now()}`,
      orderCode: generateOrderCode(),
      createdAt: new Date().toISOString(),
      deliveryTime,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      deliveryNeighborhood: 'Chapinero / Bogotá',
      items: finalItems,
      totalCOP,
      paymentMethod: activeMethod,
      planCardCode: usePlanMode
        ? verifiedPlan?.cardCode || planCardCode.trim().toUpperCase()
        : undefined,
      planDeducted: Boolean(usePlanMode && verifiedPlan && verifiedPlan.remainingLunches >= bowls.length),
      notes: notes.trim(),
      status: 'pendiente',
    };

    await onSubmitOrder(order, usePlanMode ? verifiedPlan : null);
    setSubmitting(false);
    setConfirmedOrder(order);
    onClearCart();
  };

  const buildWhatsappUrl = (order: OrderReservation) => {
    const paymentLabel =
      order.paymentMethod === 'plan_tiquetera'
        ? `Plan Tiquetera (${order.planCardCode || 'Por verificar'}) — Domicilio GRATIS`
        : 'Solicitud de domicilio (Catatumbo calcula valor de envío y responde total por WhatsApp)';

    const lines = [
      `Hola Catatumbo, confirmo mi solicitud de domicilio *${order.orderCode}*:`,
      `• Nombre: ${order.customerName}`,
      `• WhatsApp: ${order.customerPhone}`,
      `• Dirección: ${order.deliveryAddress}`,
      `• Hora entrega: ${order.deliveryTime}`,
      `• Cantidad: ${order.items.length} pedido(s)`,
      `• Modalidad: ${paymentLabel}`,
      '',
      '*Detalle del pedido:*',
      ...order.items.map(
        (i) =>
          `- ${i.quantity}x ${i.name}${i.requiresApproval ? ' [REQUIERE APROBACIÓN]' : ''}${
            i.details ? ` (${i.details})` : ''
          }`,
      ),
      '',
      order.paymentMethod === 'plan_tiquetera'
        ? order.totalCOP > 0
          ? `Almuerzos cubiertos por Plan · Adicional proteína extra manual: ${formatCOP(order.totalCOP)}`
          : 'Total: Sin costo (cubierto por Plan)'
        : `Subtotal platos: ${formatCOP(order.totalCOP)} + domicilio variable (quedo atento al total por WhatsApp)`,
    ];
    return `https://wa.me/${CATATUMBO_INFO.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const copyPaymentHandle = (type: 'bbva' | 'nequi', value: string) => {
    void navigator.clipboard.writeText(value);
    setCopiedPaymentKey(type);
    setTimeout(() => setCopiedPaymentKey(null), 2000);
  };

  const hasEnabledClientPayments = showBbvaToClient || showNequiToClient;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Pedir Domicilio Catatumbo"
    >
      <div className="w-full max-w-xl bg-[#FAF7F2] h-full overflow-y-auto border-l border-[#E2D5C5] flex flex-col">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-[#181513] text-white flex items-center justify-between border-b border-white/10 sticky top-0 z-10">
          <div>
            <h2 className="font-display text-xl font-bold">Pedir Domicilio</h2>
            <p className="text-xs text-stone-300">
              <a
                href={CATATUMBO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#EB6B1D]"
              >
                {CATATUMBO_INFO.address}
              </a>{' '}
              · Tel. {CATATUMBO_INFO.phoneDisplay}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Cerrar"
            className="p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 flex-1 space-y-5">
          {confirmedOrder ? (
            <div className="bg-white border border-[#E2D5C5] rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-7 h-7 text-[#EB6B1D] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-[#64101B] uppercase tracking-wider">
                    Domicilio registrado
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#181513]">
                    Pedido {confirmedOrder.orderCode}
                  </h3>
                  <p className="text-sm text-[#5A4D44] mt-1">
                    Entrega programada para las <strong>{confirmedOrder.deliveryTime}</strong> en{' '}
                    <strong>{confirmedOrder.deliveryAddress}</strong>.
                  </p>
                  {confirmedOrder.planDeducted && confirmedOrder.planCardCode && (
                    <p className="text-xs font-semibold text-[#64101B] mt-1">
                      Cruce realizado con tu tarjeta {confirmedOrder.planCardCode}:{' '}
                      {confirmedOrder.items.filter((it) => it.isCoveredByPlan).length} almuerzo(s)
                      descontado(s) automáticamente.
                    </p>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#EFE6DA] text-xs space-y-2">
                {confirmedOrder.items.map((item) => (
                  <div key={item.id} className="space-y-0.5">
                    <div className="flex justify-between gap-2 font-semibold text-[#181513]">
                      <span>
                        {item.quantity}x {item.name}
                      </span>
                      <span className="font-mono-tabular">
                        {item.isCoveredByPlan && item.unitPrice === 0
                          ? 'Plan'
                          : item.isCoveredByPlan && item.unitPrice > 0
                            ? `Plan + ${formatCOP(item.unitPrice)}`
                            : formatCOP(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                    {item.details && <p className="text-[#66584E]">{item.details}</p>}
                  </div>
                ))}
                <div className="pt-2 border-t border-[#E2D5C5] flex justify-between font-bold text-sm text-[#181513]">
                  <span>Total</span>
                  <span className="font-mono-tabular">
                    {confirmedOrder.paymentMethod === 'plan_tiquetera'
                      ? confirmedOrder.totalCOP > 0
                        ? `Plan + ${formatCOP(confirmedOrder.totalCOP)}`
                        : 'Sin costo (Plan)'
                      : `${formatCOP(confirmedOrder.totalCOP)} + envío`}
                  </span>
                </div>
                {confirmedOrder.paymentMethod !== 'plan_tiquetera' && (
                  <p className="text-[11px] text-[#64101B]">
                    El administrador calculará el valor del domicilio y te responderá por WhatsApp
                    con el monto total.
                  </p>
                )}
              </div>

              {confirmedOrder.paymentMethod !== 'plan_tiquetera' && hasEnabledClientPayments && (
                <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#D8C9B8] space-y-2.5 text-xs">
                  <div className="font-bold text-[#181513]">
                    Métodos de pago de Catatumbo:
                  </div>
                  {showBbvaToClient && (
                    <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#E2D5C5]">
                      <div>
                        <span className="text-[11px] uppercase font-bold text-[#64101B] block">
                          Llave BBVA
                        </span>
                        <span className="font-mono-tabular text-sm font-bold text-[#181513]">
                          {bbvaKey}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyPaymentHandle('bbva', bbvaKey)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedPaymentKey === 'bbva' ? 'Copiado' : 'Copiar'}</span>
                      </button>
                    </div>
                  )}
                  {showNequiToClient && (
                    <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#E2D5C5]">
                      <div>
                        <span className="text-[11px] uppercase font-bold text-[#EB6B1D] block">
                          Nequi
                        </span>
                        <span className="font-mono-tabular text-sm font-bold text-[#181513]">
                          {nequiNumber}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyPaymentHandle('nequi', nequiNumber)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold"
                      >
                        <Copy className="w-3 h-3" />
                        <span>{copiedPaymentKey === 'nequi' ? 'Copiado' : 'Copiar'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-2.5">
                <a
                  href={buildWhatsappUrl(confirmedOrder)}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar pedido por WhatsApp ({CATATUMBO_INFO.phoneDisplay})</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrder(null);
                    onClose();
                    onViewOrderQueue();
                  }}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#181513] hover:bg-[#2E2925] text-white text-sm font-semibold transition-colors"
                >
                  Ver mi pedido en Pedidos en Cola
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrder(null);
                    onClose();
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#D8C9B8] text-sm font-medium text-[#181513] hover:bg-[#F2EAE0]"
                >
                  Volver al portal
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleConfirm} className="space-y-5">
              {/* Step 1: Client Mode Switch (Con Plan sin costo vs Sin Plan + envío variable) */}
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2EAE0] rounded-xl">
                <button
                  type="button"
                  onClick={() => setUsePlanMode(true)}
                  className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors ${
                    usePlanMode
                      ? 'bg-[#64101B] text-white'
                      : 'text-[#181513] hover:bg-white/70'
                  }`}
                >
                  Con Plan (Sin costo)
                </button>
                <button
                  type="button"
                  onClick={() => setUsePlanMode(false)}
                  className={`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors ${
                    !usePlanMode
                      ? 'bg-[#181513] text-white'
                      : 'text-[#181513] hover:bg-white/70'
                  }`}
                >
                  Sin Plan ($19.900 + envío)
                </button>
              </div>

              {/* Plan Cross-Verification Card */}
              {usePlanMode && (
                <div className="bg-white border border-[#E6B8BE] rounded-xl p-4 space-y-3">
                  <label className="block text-xs font-bold text-[#64101B]">
                    Código único del plan (cruza tu domicilio con tu tiquetera)
                  </label>
                  <div className="flex gap-2">
                    <input
                      required={usePlanMode}
                      type="text"
                      value={planCardCode}
                      onChange={(e) => {
                        setPlanCardCode(e.target.value);
                        setVerifiedPlan(null);
                      }}
                      placeholder="Ej. CAT-1235-TRE o celular"
                      className="flex-1 px-3 py-2 rounded-lg border border-[#D99DA6] bg-[#FAF7F2] text-sm font-mono-tabular"
                    />
                    <button
                      type="button"
                      onClick={() => void handleVerifyPlanCode()}
                      disabled={checkingPlan}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-xs font-semibold whitespace-nowrap"
                    >
                      <Search className="w-3.5 h-3.5" />
                      <span>{checkingPlan ? 'Validando...' : 'Validar Plan'}</span>
                    </button>
                  </div>

                  {verifiedPlan && (
                    <div className="p-3 rounded-lg bg-[#64101B] text-white text-xs space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold">{verifiedPlan.name}</span>
                        <span className="font-mono-tabular font-bold bg-white/15 px-2 py-0.5 rounded">
                          {verifiedPlan.cardCode}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-rose-100">
                        <span>
                          Saldo actual: {verifiedPlan.remainingLunches} /{' '}
                          {verifiedPlan.totalLunches}
                        </span>
                        {verifiedPlan.remainingLunches >= bowls.length ? (
                          <span className="font-semibold text-white">
                            Quedará en: {verifiedPlan.remainingLunches - bowls.length} /{' '}
                            {verifiedPlan.totalLunches}
                          </span>
                        ) : (
                          <span className="font-semibold text-[#FDE68A]">
                            Saldo insuficiente para {bowls.length} almuerzos
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {planLookupMsg && (
                    <p className="text-xs font-medium text-[#64101B]">{planLookupMsg}</p>
                  )}
                </div>
              )}

              {/* Daily Lunch Combination Builder (NO checkbox on heading + multi-order quantity + per-bowl breakdown) */}
              <div className="bg-white border border-[#E2D5C5] rounded-xl p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F2EAE0]">
                  <div>
                    <h3 className="text-sm font-bold text-[#181513]">
                      Armar Combinación de Almuerzo de Hoy
                    </h3>
                    <p className="text-[11px] text-[#66584E]">
                      Elige cuántos almuerzos deseas pedir y arma cada desglose.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#5A2E1B]">Cantidad:</span>
                    <div className="inline-flex items-center border border-[#D8C9B8] rounded-lg bg-[#FAF7F2]">
                      <button
                        type="button"
                        onClick={() => setOrderQuantity(bowls.length - 1)}
                        disabled={bowls.length <= 1}
                        aria-label="Disminuir cantidad"
                        className="p-1.5 hover:bg-[#EFE6DA] disabled:opacity-40"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={30}
                        value={bowls.length}
                        onChange={(e) => setOrderQuantity(Number(e.target.value))}
                        aria-label="Cantidad de almuerzos"
                        className="w-11 text-center bg-transparent text-xs font-mono-tabular font-bold text-[#181513] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setOrderQuantity(bowls.length + 1)}
                        aria-label="Aumentar cantidad"
                        className="p-1.5 hover:bg-[#EFE6DA]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Per-Bowl Breakdown Cards */}
                <div className="space-y-4">
                  {bowls.map((bowl, idx) => {
                    const bowlPrice = getBowlUnitPrice(bowl);
                    const canClaimFreeBonus =
                      usePlanMode &&
                      Boolean(verifiedPlan?.bonusProteinAvailable) &&
                      (!anyBowlUsesFreeBonus || bowl.useBonusProtein);

                    return (
                      <div
                        key={`bowl-draft-${idx}`}
                        className="rounded-xl border border-[#E2D5C5] bg-[#FAF7F2]/60 p-3.5 space-y-3.5"
                      >
                        {/* Bowl Header with Repeat Previous + Subtotal */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EFE6DA]">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-[#181513] text-white text-xs font-mono-tabular font-bold">
                              Pedido #{idx + 1}
                            </span>
                            {idx > 0 && (
                              <button
                                type="button"
                                onClick={() => repeatPreviousBowl(idx)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF3EA] hover:bg-[#F3C8A8]/50 border border-[#F3C8A8] text-[#9A3E08] text-[11px] font-semibold transition-colors"
                              >
                                <Copy className="w-3 h-3" />
                                <span>Repetir pedido anterior</span>
                              </button>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="font-mono-tabular text-xs font-bold text-[#64101B]">
                              {usePlanMode
                                ? bowlPrice > 0
                                  ? `Plan + ${formatCOP(bowlPrice)}`
                                  : '1 almuerzo del plan'
                                : formatCOP(bowlPrice)}
                            </span>
                            {bowls.length > 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  setBowls((prev) => prev.filter((_, i) => i !== idx))
                                }
                                aria-label={`Quitar pedido #${idx + 1}`}
                                className="p-1 text-[#8C7B6E] hover:text-[#64101B]"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Base (Negro) */}
                        <div>
                          <div className="text-[11px] font-bold uppercase text-[#181513] mb-1.5">
                            Base (1)
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {dailyMenu.bases.map((item) => {
                              const on = bowl.base === item;
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  onClick={() =>
                                    updateBowl(idx, (b) => ({ ...b, base: item }))
                                  }
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                                    on
                                      ? 'bg-[#181513] text-white border-[#181513]'
                                      : 'bg-white text-[#181513] border-[#D8C9B8]'
                                  }`}
                                >
                                  {on && <Check className="w-3 h-3 text-[#EB6B1D]" />}
                                  <span>{item}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Proteína principal + Proteína extra manual */}
                        <div className="space-y-2">
                          <div className="text-[11px] font-bold uppercase text-[#64101B]">
                            Proteína principal (1)
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {dailyMenu.proteins.map((item) => {
                              const on = bowl.protein === item;
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  onClick={() =>
                                    updateBowl(idx, (b) => ({ ...b, protein: item }))
                                  }
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                                    on
                                      ? 'bg-[#64101B] text-white border-[#64101B]'
                                      : 'bg-white text-[#181513] border-[#E6B8BE]'
                                  }`}
                                >
                                  {on && <Check className="w-3 h-3" />}
                                  <span>{item}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Manual Extra Protein Option (+$6.000) & Plan Bonus Protein */}
                          <div className="pt-1 space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  updateBowl(idx, (b) => ({
                                    ...b,
                                    manualExtraProtein: !b.manualExtraProtein,
                                    useBonusProtein: !b.manualExtraProtein
                                      ? false
                                      : b.useBonusProtein,
                                  }))
                                }
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                                  bowl.manualExtraProtein
                                    ? 'bg-[#64101B] text-white border-[#64101B]'
                                    : 'bg-white text-[#64101B] border-[#E6B8BE] hover:bg-[#FCEEEF]'
                                }`}
                              >
                                {bowl.manualExtraProtein ? (
                                  <Check className="w-3.5 h-3.5" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5" />
                                )}
                                <span>
                                  Añadir proteína extra manual (+
                                  {formatCOP(CATATUMBO_INFO.extraProteinPrice)})
                                </span>
                              </button>

                              {canClaimFreeBonus && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleToggleFreeBonus(idx, !bowl.useBonusProtein)
                                  }
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                                    bowl.useBonusProtein
                                      ? 'bg-[#EB6B1D] text-white border-[#EB6B1D]'
                                      : 'bg-white text-[#9A3E08] border-[#F3C8A8] hover:bg-[#FFF3EA]'
                                  }`}
                                >
                                  <Sparkles className="w-3.5 h-3.5" />
                                  <span>Usar proteína extra GRATIS del plan ($0)</span>
                                </button>
                              )}
                            </div>

                            {(bowl.manualExtraProtein || bowl.useBonusProtein) && (
                              <div className="p-2.5 rounded-lg bg-white border border-[#E6B8BE] space-y-1.5">
                                <div className="text-[11px] font-bold text-[#64101B]">
                                  Elige tu proteína extra:
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                  {dailyMenu.proteins.map((item) => {
                                    const on = bowl.extraProteinName === item;
                                    return (
                                      <button
                                        key={`extra-${item}`}
                                        type="button"
                                        onClick={() =>
                                          updateBowl(idx, (b) => ({
                                            ...b,
                                            extraProteinName: item,
                                          }))
                                        }
                                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium ${
                                          on
                                            ? 'bg-[#64101B] text-white border-[#64101B]'
                                            : 'bg-[#FAF7F2] text-[#181513] border-[#E6B8BE]'
                                        }`}
                                      >
                                        {on && <Check className="w-3 h-3" />}
                                        <span>{item}</span>
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Acompañamientos (Naranja) */}
                        <div>
                          <div className="text-[11px] font-bold uppercase text-[#EB6B1D] mb-1.5">
                            Acompañamientos ({bowl.sides.length}/{maxSides})
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {dailyMenu.sides.map((item) => {
                              const on = bowl.sides.includes(item);
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  onClick={() => toggleSide(idx, item)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                                    on
                                      ? 'bg-[#EB6B1D] text-white border-[#EB6B1D]'
                                      : 'bg-white text-[#181513] border-[#F3C8A8]'
                                  }`}
                                >
                                  {on && <Check className="w-3 h-3" />}
                                  <span>{item}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Toppings de ensalada (Blanco/Negro) */}
                        <div>
                          <div className="text-[11px] font-bold uppercase text-[#181513] mb-1.5">
                            Toppings de ensalada ({bowl.saladToppings.length} elegidos)
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {dailyMenu.salads.map((item) => {
                              const on = bowl.saladToppings.includes(item);
                              return (
                                <button
                                  key={item}
                                  type="button"
                                  onClick={() => toggleTopping(idx, item)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                                    on
                                      ? 'bg-[#181513] text-white border-[#181513]'
                                      : 'bg-white text-[#181513] border-[#D8C9B8]'
                                  }`}
                                >
                                  {on && <Check className="w-3 h-3 text-[#EB6B1D]" />}
                                  <span>{item}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Sopa y Jugo opcionales (o solo el almuerzo) */}
                        <div className="pt-2 border-t border-[#EFE6DA] space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase text-[#181513]">
                              Sopa y Jugo del día (opcionales)
                            </span>
                            {(bowl.includeSoup || bowl.includeJuice) && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateBowl(idx, (b) => ({
                                    ...b,
                                    includeSoup: false,
                                    includeJuice: false,
                                  }))
                                }
                                className="text-[11px] font-semibold text-[#64101B] underline"
                              >
                                Solo el almuerzo
                              </button>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateBowl(idx, (b) => ({ ...b, includeSoup: !b.includeSoup }))
                              }
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                                bowl.includeSoup
                                  ? 'bg-[#EB6B1D] text-white border-[#EB6B1D]'
                                  : 'bg-white text-[#66584E] border-[#D8C9B8]'
                              }`}
                            >
                              {bowl.includeSoup && <Check className="w-3 h-3" />}
                              <span>
                                🥣{' '}
                                {bowl.includeSoup
                                  ? dailyMenu.soupOrCream[0] || 'Crema del día'
                                  : 'Sin sopa'}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateBowl(idx, (b) => ({
                                  ...b,
                                  includeJuice: !b.includeJuice,
                                }))
                              }
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                                bowl.includeJuice
                                  ? 'bg-[#64101B] text-white border-[#64101B]'
                                  : 'bg-white text-[#66584E] border-[#D8C9B8]'
                              }`}
                            >
                              {bowl.includeJuice && <Check className="w-3 h-3" />}
                              <span>
                                🥤{' '}
                                {bowl.includeJuice
                                  ? dailyMenu.juices[0] || 'Jugo del día'
                                  : 'Sin jugo'}
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Extra Items if any */}
              {items.length > 0 && (
                <div className="bg-white border border-[#E2D5C5] rounded-xl p-4 space-y-2.5">
                  <div className="text-xs font-bold uppercase text-[#5A2E1B]">
                    Adicionales en tu pedido
                  </div>
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 text-xs py-1.5 border-b border-[#F2EAE0] last:border-0"
                    >
                      <div className="flex-1">
                        <div className="font-semibold text-[#181513]">{item.name}</div>
                        {item.details && <div className="text-[#66584E]">{item.details}</div>}
                      </div>
                      <div className="inline-flex items-center border border-[#D8C9B8] rounded-md">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="p-1 hover:bg-[#F2EAE0]"
                          aria-label="Restar"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 font-mono-tabular font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="p-1 hover:bg-[#F2EAE0]"
                          aria-label="Sumar"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-mono-tabular font-bold text-[#64101B]">
                        {formatCOP(item.unitPrice * item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1 text-[#8C7B6E] hover:text-[#64101B]"
                        aria-label="Eliminar"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Delivery & Payment Form */}
              <div className="bg-white border border-[#E2D5C5] rounded-xl p-4 space-y-3.5">
                <h3 className="font-display text-lg font-bold text-[#181513]">
                  Datos de entrega y pago
                </h3>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                      Nombre completo
                    </label>
                    <input
                      required
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Tu nombre"
                      className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                      WhatsApp
                    </label>
                    <input
                      required
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="314 000 0000"
                      className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 relative">
                    <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                      Dirección de entrega
                    </label>
                    <div className="relative flex items-center">
                      <button
                        type="button"
                        onClick={() => setShowAddressSuggestions((s) => !s)}
                        title="Ver direcciones registradas"
                        aria-label="Buscar direcciones registradas"
                        className="absolute left-2.5 p-1 text-[#64101B] hover:text-[#EB6B1D]"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                      <input
                        required
                        type="text"
                        value={deliveryAddress}
                        onFocus={() => setShowAddressSuggestions(true)}
                        onChange={(e) => {
                          setDeliveryAddress(e.target.value);
                          setShowAddressSuggestions(true);
                        }}
                        placeholder="Busca con la lupa o escribe tu dirección"
                        className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
                      />
                    </div>

                    {showAddressSuggestions && matchingAddresses.length > 0 && (
                      <div className="mt-1.5 bg-white border border-[#D8C9B8] rounded-lg shadow-lg max-h-44 overflow-y-auto divide-y divide-[#F2EAE0] z-20">
                        <div className="px-3 py-1.5 bg-[#FAF7F2] flex items-center justify-between text-[11px] font-semibold text-[#5A2E1B]">
                          <span>Direcciones sugeridas ({matchingAddresses.length})</span>
                          <button
                            type="button"
                            onClick={() => setShowAddressSuggestions(false)}
                            className="text-[#66584E] hover:text-[#181513]"
                          >
                            Cerrar
                          </button>
                        </div>
                        {matchingAddresses.slice(0, 6).map((entry) => (
                          <button
                            key={entry.address}
                            type="button"
                            onClick={() => {
                              setDeliveryAddress(entry.address);
                              setShowAddressSuggestions(false);
                            }}
                            className="w-full text-left px-3 py-2 hover:bg-[#FFF3EA] transition-colors flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="font-medium text-[#181513]">{entry.address}</span>
                            <span className="text-[11px] text-[#66584E] shrink-0">
                              {entry.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                      Hora entrega
                    </label>
                    <select
                      value={deliveryTime}
                      onChange={(e) => setDeliveryTime(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
                    >
                      {DELIVERY_TIMES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {usePlanMode ? (
                  <div className="p-3 rounded-lg bg-[#FCEEEF] border border-[#E6B8BE] text-xs text-[#64101B]">
                    <strong>Sin costo ni método de pago requerido:</strong> tu almuerzo y el
                    domicilio quedan cubiertos con tu Plan Tiquetera.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-lg bg-[#FFF3EA] border border-[#F3C8A8] text-xs text-[#7C3409]">
                      <strong>Solicitud de domicilio ($19.900 + envío variable):</strong> al enviar
                      tu pedido, el equipo de Catatumbo calcula el valor del domicilio según tu
                      dirección y te responde por WhatsApp con el monto total.
                    </div>

                    {hasEnabledClientPayments && (
                      <div className="p-3 rounded-lg bg-[#FAF7F2] border border-[#D8C9B8] space-y-2 text-xs">
                        <div className="font-bold text-[#181513]">
                          Métodos de pago habilitados por Catatumbo:
                        </div>
                        <div className="grid sm:grid-cols-2 gap-2">
                          {showBbvaToClient && (
                            <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#E2D5C5]">
                              <div>
                                <span className="text-[10px] uppercase font-bold text-[#64101B] block">
                                  Llave BBVA
                                </span>
                                <span className="font-mono-tabular font-bold text-[#181513]">
                                  {bbvaKey}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => copyPaymentHandle('bbva', bbvaKey)}
                                className="px-2 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold"
                              >
                                {copiedPaymentKey === 'bbva' ? 'Copiado' : 'Copiar'}
                              </button>
                            </div>
                          )}
                          {showNequiToClient && (
                            <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#E2D5C5]">
                              <div>
                                <span className="text-[10px] uppercase font-bold text-[#EB6B1D] block">
                                  Nequi
                                </span>
                                <span className="font-mono-tabular font-bold text-[#181513]">
                                  {nequiNumber}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => copyPaymentHandle('nequi', nequiNumber)}
                                className="px-2 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold"
                              >
                                {copiedPaymentKey === 'nequi' ? 'Copiado' : 'Copiar'}
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                    Observaciones (opcional)
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Portería, sin cebolla, etc."
                    className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between px-1">
                <span className="text-sm font-semibold text-[#181513]">
                  {usePlanMode ? `Resumen (${bowls.length} almuerzo/s)` : 'Total estimado'}
                </span>
                <span className="font-mono-tabular text-lg sm:text-xl font-bold text-[#64101B]">
                  {usePlanMode
                    ? totalCOP > 0
                      ? `Plan + ${formatCOP(totalCOP)}`
                      : 'Sin costo (Plan)'
                    : `${formatCOP(totalCOP)} + envío`}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting || planInsufficient}
                className="w-full py-3.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors disabled:opacity-50"
              >
                {submitting
                  ? 'Confirmando...'
                  : usePlanMode
                    ? `Confirmar (${bowls.length}) y Cruzar con mi Plan`
                    : `Enviar Solicitud (${bowls.length})`}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
