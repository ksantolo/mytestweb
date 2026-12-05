import {
  CalendarClock,
  Check,
  Code2,
  Copy,
  CreditCard,
  Download,
  ExternalLink,
  Gift,
  History,
  Image as ImageIcon,
  Lock,
  Minus,
  Plus,
  Receipt,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  Trash2,
  Upload,
  UserPlus,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CAPSULE_COLORS,
  CATATUMBO_INFO,
  DEFAULT_VISUAL_MENU_SLOTS,
  formatCOP,
  getBogotaDateISO,
} from '../data/catatumboCatalog';
import { CODIGO_GS_SOURCE, generateStandaloneHtml } from '../services/appsScriptCode';
import {
  ORDER_STATUS_LABELS,
  callAppsScriptGet,
  compressHdMenuImage,
  findClientsByQuery,
  generateCardCode,
  normalizePhone,
} from '../services/portalStore';
import type {
  CapsuleColorKey,
  ClientPlan,
  DailyMenu,
  ExpenseCategory,
  ExpenseRecord,
  ExpenseStatus,
  MenuPresetOption,
  MenuPresets,
  OrderReservation,
  OrderStatus,
  TicketTransaction,
  VisualMenuSlot,
} from '../types/catatumbo';

type AdminTab = 'menu' | 'carta' | 'clientes' | 'pedidos' | 'gastos' | 'pagos' | 'sheets';

const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  gasto_diario: 'Gasto diario',
  inventario: 'Reponer inventario',
  salario: 'Salario',
  factura: 'Factura a pagar',
};

interface AdminConsoleProps {
  clients: ClientPlan[];
  transactions: TicketTransaction[];
  dailyMenu: DailyMenu;
  presets: MenuPresets;
  orders: OrderReservation[];
  expenses: ExpenseRecord[];
  appsScriptUrl: string;
  adminPin: string;
  storeOpen: boolean;
  bbvaKey: string;
  nequiNumber: string;
  showBbvaToClient: boolean;
  showNequiToClient: boolean;
  visualMenuSlots: VisualMenuSlot[];
  hideDefaultMenuCards: boolean;
  lastSyncAt?: string;
  onRegisterClient: (data: {
    name: string;
    phone: string;
    cardCode: string;
    address: string;
    notes: string;
  }) => Promise<void>;
  onRedeemLunch: (cardCode: string, useBonusProtein?: boolean, note?: string) => Promise<void>;
  onRenewPlan: (cardCode: string) => Promise<void>;
  onToggleBonusProtein: (cardCode: string) => Promise<void>;
  onPublishDailyMenu: (menu: DailyMenu, presets: MenuPresets) => Promise<void>;
  onSaveVisualMenu: (slots: VisualMenuSlot[], hideDefaults: boolean) => Promise<void>;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  onDeductOrderFromPlan: (order: OrderReservation) => Promise<void>;
  onAddExpense: (expense: Omit<ExpenseRecord, 'id' | 'createdAt'>) => Promise<void>;
  onToggleExpenseStatus: (expenseId: string) => Promise<void>;
  onDeleteExpense: (expenseId: string) => Promise<void>;
  onSavePaymentSettings: (settings: {
    bbvaKey: string;
    nequiNumber: string;
    showBbvaToClient: boolean;
    showNequiToClient: boolean;
  }) => Promise<void>;
  onToggleStoreOpen: (open: boolean) => Promise<void>;
  onSaveSettings: (appsScriptUrl: string, adminPin: string) => Promise<void>;
  onSyncFromSheets: () => Promise<{ ok: boolean; message: string }>;
  onBackToPortal?: () => void;
}

const MENU_CATEGORIES: {
  menuKey: keyof Pick<
    DailyMenu,
    'soupOrCream' | 'bases' | 'proteins' | 'sides' | 'salads' | 'juices'
  >;
  presetKey: keyof MenuPresets;
  title: string;
  defaultColor: CapsuleColorKey;
  placeholder: string;
}[] = [
  {
    menuKey: 'bases',
    presetKey: 'bases',
    title: '🍚 Bases (escoge 1 · fijo Arroz blanco)',
    defaultColor: 'blanco',
    placeholder: 'Ej. Arroz con fideos',
  },
  {
    menuKey: 'proteins',
    presetKey: 'proteins',
    title: '🍗 Proteínas (pollo, cerdo y res)',
    defaultColor: 'vinotinto',
    placeholder: 'Ej. Sobrebarriga en salsa',
  },
  {
    menuKey: 'sides',
    presetKey: 'sides',
    title: '🥘 Acompañamientos (fijo Lentejas + opciones)',
    defaultColor: 'naranja',
    placeholder: 'Ej. Papa salada al perejil',
  },
  {
    menuKey: 'salads',
    presetKey: 'salads',
    title: '🥗 Arma tu ensalada con toppings',
    defaultColor: 'negro',
    placeholder: 'Ej. Maíz tierno con tomate',
  },
  {
    menuKey: 'soupOrCream',
    presetKey: 'soups',
    title: '🥣 Sopa o Crema del día (usualmente 1)',
    defaultColor: 'naranja',
    placeholder: 'Ej. Crema de maíz tierno',
  },
  {
    menuKey: 'juices',
    presetKey: 'juices',
    title: '🥤 Jugo del día (usualmente 1)',
    defaultColor: 'vinotinto',
    placeholder: 'Ej. Jugo de guanábana',
  },
];

const COLOR_KEYS = Object.keys(CAPSULE_COLORS) as CapsuleColorKey[];

export function AdminConsole({
  clients,
  transactions,
  dailyMenu,
  presets,
  orders,
  expenses,
  appsScriptUrl,
  adminPin,
  storeOpen,
  bbvaKey,
  nequiNumber,
  showBbvaToClient,
  showNequiToClient,
  visualMenuSlots,
  hideDefaultMenuCards,
  lastSyncAt,
  onRegisterClient,
  onRedeemLunch,
  onRenewPlan,
  onToggleBonusProtein,
  onPublishDailyMenu,
  onSaveVisualMenu,
  onUpdateOrderStatus,
  onDeductOrderFromPlan,
  onAddExpense,
  onToggleExpenseStatus,
  onDeleteExpense,
  onSavePaymentSettings,
  onToggleStoreOpen,
  onSaveSettings,
  onSyncFromSheets,
  onBackToPortal,
}: AdminConsoleProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('menu');

  // Menu builder state
  const [draftMenu, setDraftMenu] = useState<DailyMenu>(dailyMenu);
  const [draftPresets, setDraftPresets] = useState<MenuPresets>(presets);
  const [newInputs, setNewInputs] = useState<Record<string, string>>({});
  const [newColors, setNewColors] = useState<Record<string, CapsuleColorKey>>({});
  const [menuSavedMsg, setMenuSavedMsg] = useState('');
  const [copiedMenuWhatsapp, setCopiedMenuWhatsapp] = useState(false);

  // Client registration & filter state
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientCode, setClientCode] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [clientSearch, setClientSearch] = useState('');
  const [clientFilter, setClientFilter] = useState<'todos' | 'activo' | 'agotado'>('todos');
  const [selectedHistoryCode, setSelectedHistoryCode] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string>('');

  // Expenses & Bills state
  const currentMonthISO = getBogotaDateISO().slice(0, 7);
  const [expCategory, setExpCategory] = useState<ExpenseCategory>('gasto_diario');
  const [expDate, setExpDate] = useState<string>(getBogotaDateISO());
  const [expDescription, setExpDescription] = useState<string>('');
  const [expAmount, setExpAmount] = useState<string>('');
  const [expDueDate, setExpDueDate] = useState<string>('');
  const [expStatus, setExpStatus] = useState<ExpenseStatus>('pagado');
  const [expNotes, setExpNotes] = useState<string>('');
  const [expFilterCategory, setExpFilterCategory] = useState<'todas' | ExpenseCategory>('todas');
  const [expFilterMonth, setExpFilterMonth] = useState<string>(currentMonthISO);

  // Payment methods config state
  const [draftBbvaKey, setDraftBbvaKey] = useState<string>(bbvaKey);
  const [draftNequiNumber, setDraftNequiNumber] = useState<string>(nequiNumber);
  const [draftShowBbva, setDraftShowBbva] = useState<boolean>(showBbvaToClient);
  const [draftShowNequi, setDraftShowNequi] = useState<boolean>(showNequiToClient);
  const [paymentSavedMsg, setPaymentSavedMsg] = useState<string>('');

  // Visual HD Menu state
  const [draftVisualSlots, setDraftVisualSlots] = useState<VisualMenuSlot[]>(
    visualMenuSlots.length ? visualMenuSlots : DEFAULT_VISUAL_MENU_SLOTS,
  );
  const [draftHideDefaults, setDraftHideDefaults] = useState<boolean>(hideDefaultMenuCards);
  const [visualMenuSavedMsg, setVisualMenuSavedMsg] = useState<string>('');
  const [uploadingSlotId, setUploadingSlotId] = useState<string>('');

  // Sheets & Deploy state
  const [urlInput, setUrlInput] = useState(appsScriptUrl);
  const [pinConfigInput, setPinConfigInput] = useState(adminPin);
  const [syncMessage, setSyncMessage] = useState('');
  const [copiedGs, setCopiedGs] = useState(false);
  const [deliveryFees, setDeliveryFees] = useState<Record<string, string>>({});

  useEffect(() => {
    setDraftMenu(dailyMenu);
  }, [dailyMenu]);

  useEffect(() => {
    setDraftPresets(presets);
  }, [presets]);

  useEffect(() => {
    setUrlInput(appsScriptUrl);
    setPinConfigInput(adminPin);
  }, [appsScriptUrl, adminPin]);

  useEffect(() => {
    setDraftBbvaKey(bbvaKey);
    setDraftNequiNumber(nequiNumber);
    setDraftShowBbva(showBbvaToClient);
    setDraftShowNequi(showNequiToClient);
  }, [bbvaKey, nequiNumber, showBbvaToClient, showNequiToClient]);

  useEffect(() => {
    setDraftVisualSlots(visualMenuSlots.length ? visualMenuSlots : DEFAULT_VISUAL_MENU_SLOTS);
    setDraftHideDefaults(hideDefaultMenuCards);
  }, [visualMenuSlots, hideDefaultMenuCards]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === (adminPin || '1990')) {
      setUnlocked(true);
      setPinError('');
    } else {
      setPinError('PIN incorrecto. Verifica e intenta nuevamente.');
    }
  };

  if (!unlocked) {
    return (
      <section className="max-w-md mx-auto px-4 py-16">
        <div className="bg-white border border-[#E2D5C5] rounded-2xl p-7 space-y-5">
          <div className="w-11 h-11 rounded-xl bg-[#181513] text-white flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold text-[#1D1815]">
              Panel Administrativo Catatumbo
            </h2>
            <p className="text-sm text-[#66584E]">
              Ingresa el PIN de administración para actualizar el menú diario a las 10:00 a.m.,
              gestionar tiqueteras de clientes, pedidos de almuerzo y Google Sheets.
            </p>
          </div>
          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <label htmlFor="admin-pin" className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                PIN de acceso
              </label>
              <input
                id="admin-pin"
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Ingresa el PIN"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-mono-tabular"
              />
            </div>
            {pinError && <p className="text-xs font-medium text-[#64101B]">{pinError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#181513] hover:bg-[#332E2A] text-white text-sm font-semibold transition-colors"
            >
              Desbloquear Panel
            </button>
          </form>
          <p className="text-xs text-[#8C7B6E] pt-2 border-t border-[#F2EAE0]">
            PIN inicial por defecto: <span className="font-mono-tabular font-semibold">1990</span>{' '}
            (puedes cambiarlo en la pestaña Google Sheets y Deploy).
          </p>
        </div>
      </section>
    );
  }

  // Menu Capsule Builder handlers
  const toggleCapsule = (
    menuKey: keyof Pick<
      DailyMenu,
      'soupOrCream' | 'bases' | 'proteins' | 'sides' | 'salads' | 'juices'
    >,
    label: string,
  ) => {
    setDraftMenu((prev) => {
      const current = prev[menuKey];
      const next = current.includes(label)
        ? current.filter((item) => item !== label)
        : [...current, label];
      return { ...prev, [menuKey]: next };
    });
  };

  const addCustomCapsule = (
    menuKey: keyof Pick<
      DailyMenu,
      'soupOrCream' | 'bases' | 'proteins' | 'sides' | 'salads' | 'juices'
    >,
    presetKey: keyof MenuPresets,
    defaultColor: CapsuleColorKey,
  ) => {
    const raw = (newInputs[presetKey] ?? '').trim();
    if (!raw) return;

    const chosenColor = newColors[presetKey] ?? defaultColor;
    const exists = draftPresets[presetKey].some(
      (opt) => opt.label.toLowerCase() === raw.toLowerCase(),
    );

    if (!exists) {
      const newOpt: MenuPresetOption = {
        id: `${presetKey}-${Date.now()}`,
        label: raw,
        colorKey: chosenColor,
      };
      setDraftPresets((prev) => ({
        ...prev,
        [presetKey]: [...prev[presetKey], newOpt],
      }));
    }

    setDraftMenu((prev) => {
      if (prev[menuKey].includes(raw)) return prev;
      return { ...prev, [menuKey]: [...prev[menuKey], raw] };
    });

    setNewInputs((prev) => ({ ...prev, [presetKey]: '' }));
  };

  const removeCustomCapsule = (
    menuKey: keyof Pick<
      DailyMenu,
      'soupOrCream' | 'bases' | 'proteins' | 'sides' | 'salads' | 'juices'
    >,
    presetKey: keyof MenuPresets,
    label: string,
  ) => {
    setDraftPresets((prev) => ({
      ...prev,
      [presetKey]: prev[presetKey].filter((item) => item.label !== label),
    }));
    setDraftMenu((prev) => ({
      ...prev,
      [menuKey]: prev[menuKey].filter((item) => item !== label),
    }));
  };

  const applyTemplate = (template: 'clasico' | 'colombiano' | 'fit') => {
    if (template === 'clasico') {
      setDraftMenu((prev) => ({
        ...prev,
        soupOrCream: ['Crema de espinaca'],
        bases: ['Arroz blanco 🍚', 'Arroz amarillo', 'Pasta en salsa bechamel'],
        proteins: [
          'Pollo desmechado',
          'Lomo de cerdo en salsa rose con champiñones',
          'Goulash de res',
        ],
        sides: [
          'Lentejas',
          'Arvejas',
          'Madurito',
          'Zuchini salteado',
          'Puré a la napolitana',
          'Habichuela salteada en salsa negra',
          'Espinacas con huevo y papitas',
        ],
        salads: [
          'Papas con mostaza y perejil',
          'Lechuga con huevo',
          'Pepino',
          'Zanahoria rayada',
        ],
        juices: ['Jugo de mora'],
      }));
    } else if (template === 'colombiano') {
      setDraftMenu((prev) => ({
        ...prev,
        soupOrCream: ['Ajiaco santafereño'],
        bases: ['Arroz blanco 🍚', 'Arroz con coco'],
        proteins: ['Pollo desmechado', 'Chicharrón crocante', 'Carne desmechada'],
        sides: ['Lentejas', 'Fríjoles de la casa', 'Madurito', 'Aguacate 🥑'],
        salads: ['Lechuga con huevo', 'Pepino', 'Tomate y maíz tierno'],
        juices: ['Jugo de lulo'],
      }));
    } else {
      setDraftMenu((prev) => ({
        ...prev,
        soupOrCream: ['Sopa de verduras'],
        bases: ['Arroz blanco 🍚', 'Arroz integral'],
        proteins: ['Pechuga a la plancha', 'Camarones salteados', 'Goulash de res'],
        sides: ['Lentejas', 'Zuchini salteado', 'Espinacas con huevo y papitas', 'Aguacate 🥑'],
        salads: ['Pepino', 'Zanahoria rayada', 'Lechuga con huevo'],
        juices: ['Limonada natural'],
      }));
    }
  };

  const buildWhatsappMenuText = () => {
    const blocks: string[] = [
      'Hola. ☀️',
      '',
      'Elige tu almuerzo con las siguientes opciones 😍 ⚡️🥑🍗🥘',
    ];

    if (draftMenu.bases.length > 0) {
      blocks.push('', '*Escoge una base:*', '', ...draftMenu.bases.map((i) => `- ${i}`));
    }
    if (draftMenu.proteins.length > 0) {
      blocks.push('', '*Escoge tu proteínas*', '', ...draftMenu.proteins.map((i) => `- ${i}`));
    }
    if (draftMenu.sides.length > 0) {
      blocks.push(
        '',
        '*Escoge 2 acompañamientos:*',
        '',
        ...draftMenu.sides.map((i) => `- ${i}`),
      );
    }
    if (draftMenu.salads.length > 0) {
      blocks.push(
        '',
        '*Arma tu ensalada con toppings*',
        '',
        ...draftMenu.salads.map((i) => `- ${i}`),
      );
    }
    if (draftMenu.soupOrCream.length > 0 || draftMenu.juices.length > 0) {
      blocks.push('');
      if (draftMenu.soupOrCream.length > 0) {
        blocks.push(`🥣 ${draftMenu.soupOrCream.join(' / ')}`);
      }
      if (draftMenu.juices.length > 0) {
        blocks.push(`🥤*${draftMenu.juices.join(' / ')}*`);
      }
    }

    return blocks.join('\n');
  };

  const handlePublishMenu = async () => {
    setBusyAction('menu');
    const updated: DailyMenu = {
      ...draftMenu,
      dateISO: getBogotaDateISO(),
      publishedAt: new Intl.DateTimeFormat('es-CO', {
        timeZone: 'America/Bogota',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date()),
    };
    setDraftMenu(updated);
    await onPublishDailyMenu(updated, draftPresets);
    setBusyAction('');
    setMenuSavedMsg('Menú del día publicado y sincronizado.');
    setTimeout(() => setMenuSavedMsg(''), 3500);
  };

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) return;
    setBusyAction('create-client');
    await onRegisterClient({
      name: clientName.trim(),
      phone: clientPhone.trim(),
      cardCode: clientCode.trim().toUpperCase() || generateCardCode(clients),
      address: clientAddress.trim(),
      notes: clientNotes.trim(),
    });
    setClientName('');
    setClientPhone('');
    setClientCode('');
    setClientAddress('');
    setClientNotes('');
    setBusyAction('');
  };

  const filteredClients = (
    clientSearch.trim() ? findClientsByQuery(clients, clientSearch) : clients
  ).filter((c) => (clientFilter === 'todos' ? true : c.status === clientFilter));

  const todayISO = getBogotaDateISO();
  const pendingOrdersCount = orders.filter((o) => o.status === 'pendiente').length;
  const activePlansCount = clients.filter((c) => c.remainingLunches > 0).length;
  const totalAvailableLunches = clients.reduce((acc, c) => acc + c.remainingLunches, 0);
  const pendingBills = expenses.filter(
    (e) => e.category === 'factura' && e.status === 'pendiente',
  );
  const pendingBillsTotal = pendingBills.reduce((acc, e) => acc + e.amountCOP, 0);

  const monthExpenses = expenses.filter((e) =>
    expFilterMonth === 'todos' ? true : (e.dateISO || '').slice(0, 7) === expFilterMonth,
  );
  const monthTotalSpent = monthExpenses.reduce((acc, e) => acc + e.amountCOP, 0);
  const monthInventorySalaryTotal = monthExpenses
    .filter((e) => e.category === 'inventario' || e.category === 'salario')
    .reduce((acc, e) => acc + e.amountCOP, 0);
  const filteredExpenses = monthExpenses.filter((e) =>
    expFilterCategory === 'todas' ? true : e.category === expFilterCategory,
  );

  const handleCreateExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(expAmount);
    if (!expDescription.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0) return;

    setBusyAction('create-expense');
    await onAddExpense({
      dateISO: expDate || todayISO,
      category: expCategory,
      description: expDescription.trim(),
      amountCOP: numericAmount,
      dueDate: expCategory === 'factura' ? expDueDate || todayISO : expDueDate || undefined,
      status: expStatus,
      notes: expNotes.trim() || undefined,
    });
    setExpDescription('');
    setExpAmount('');
    setExpNotes('');
    setExpDueDate('');
    setBusyAction('');
  };

  const handleSavePayments = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusyAction('save-payments');
    await onSavePaymentSettings({
      bbvaKey: draftBbvaKey.trim() || CATATUMBO_INFO.bbvaHandle,
      nequiNumber: draftNequiNumber.trim() || CATATUMBO_INFO.nequiNumber,
      showBbvaToClient: draftShowBbva,
      showNequiToClient: draftShowNequi,
    });
    setBusyAction('');
    setPaymentSavedMsg('Métodos de pago guardados. El cliente ya ve los canales marcados.');
    setTimeout(() => setPaymentSavedMsg(''), 3500);
  };

  const handleUploadSlotImage = async (slotId: string, file: File | undefined) => {
    if (!file) return;
    setUploadingSlotId(slotId);
    try {
      const optimized = await compressHdMenuImage(file);
      setDraftVisualSlots((prev) =>
        prev.map((s) => (s.id === slotId ? { ...s, imageUrl: optimized, enabled: true } : s)),
      );
    } finally {
      setUploadingSlotId('');
    }
  };

  const handleSaveVisualSlots = async () => {
    setBusyAction('save-visual-menu');
    await onSaveVisualMenu(draftVisualSlots, draftHideDefaults);
    setBusyAction('');
    setVisualMenuSavedMsg(
      'Menú Visual HD guardado. Ya se muestra en la pestaña Menú y se incluirá en tu index.html único.',
    );
    setTimeout(() => setVisualMenuSavedMsg(''), 4000);
  };

  const handleDownloadStandaloneHtml = () => {
    const htmlContent = generateStandaloneHtml(
      urlInput.trim(),
      pinConfigInput.trim() || '1990',
      {
        bbvaKey: draftBbvaKey.trim() || bbvaKey,
        nequiNumber: draftNequiNumber.trim() || nequiNumber,
        showBbvaToClient: draftShowBbva,
        showNequiToClient: draftShowNequi,
        visualMenuSlots: draftVisualSlots,
        hideDefaultMenuCards: draftHideDefaults,
      },
    );
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = 'index.html';
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Admin Header + Quick Metrics Strip */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E2D5C5]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-[#64101B] uppercase tracking-wider">
              Consola Operativa ·{' '}
              <a
                href={CATATUMBO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#EB6B1D]"
              >
                {CATATUMBO_INFO.address}
              </a>
            </span>
            <button
              type="button"
              onClick={() => void onToggleStoreOpen(!storeOpen)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                storeOpen
                  ? 'bg-[#EEF6F0] text-[#2D6A4F] border-[#B7DBC2]'
                  : 'bg-[#FCEEEF] text-[#64101B] border-[#E6B8BE]'
              }`}
            >
              {storeOpen ? '● Local abierto (clic para cerrar)' : '○ Local cerrado (clic para abrir)'}
            </button>
            {onBackToPortal && (
              <button
                type="button"
                onClick={onBackToPortal}
                className="text-xs font-semibold text-[#EB6B1D] hover:underline"
              >
                ← Volver al portal
              </button>
            )}
          </div>
          <h2 className="font-display text-3xl font-bold text-[#1D1815] mt-1">
            Administración Catatumbo
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          <div>
            <div className="text-xs text-[#66584E]">Planes activos</div>
            <div className="font-mono-tabular text-xl font-bold text-[#1D1815]">
              {activePlansCount}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#66584E]">Almuerzos por redimir</div>
            <div className="font-mono-tabular text-xl font-bold text-[#64101B]">
              {totalAvailableLunches}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#66584E]">Pedidos pendientes</div>
            <div className="font-mono-tabular text-xl font-bold text-[#EB6B1D]">
              {pendingOrdersCount}
            </div>
          </div>
          <div>
            <div className="text-xs text-[#66584E]">Facturas pendientes</div>
            <div className="font-mono-tabular text-xl font-bold text-[#1D1815]">
              {pendingBills.length}
            </div>
          </div>
        </div>
      </div>

      {/* Admin Sub-Navigation */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2EAE0] rounded-xl w-fit">
        {(
          [
            { id: 'menu', label: 'Menú Rápido (10 AM)' },
            { id: 'carta', label: 'Menú Visual (HD)' },
            { id: 'clientes', label: 'Clientes & Tiqueteras' },
            { id: 'pedidos', label: `Pedidos Domicilio (${orders.length})` },
            { id: 'gastos', label: 'Gastos y Facturas' },
            { id: 'pagos', label: 'Métodos de Pago' },
            { id: 'sheets', label: 'Google Sheets & Deploy' },
          ] as { id: AdminTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#181513] text-white'
                : 'text-[#4B3F37] hover:text-[#1D1815]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB: MENÚ VISUAL (HD) — REEMPLAZO DE ESPACIOS DE LA CARTA */}
      {activeTab === 'carta' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#E2D5C5] rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-bold text-[#1D1815]">
                Editar Menú Visual en HD (Carta completa)
              </h3>
              <p className="text-xs text-[#66584E] max-w-2xl leading-relaxed">
                Sube las imágenes en HD de cada página/espacio de tu menú (reemplazan
                automáticamente los bloques actuales de la pestaña <strong>Menú</strong>) o pega el
                enlace URL de cada imagen. Al descargar tu <strong>index.html</strong> para GitHub,
                todas las imágenes subidas quedan guardadas dentro de ese único archivo.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => void handleSaveVisualSlots()}
                disabled={busyAction === 'save-visual-menu'}
                className="px-4 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors disabled:opacity-60"
              >
                {busyAction === 'save-visual-menu' ? 'Guardando...' : 'Guardar Menú Visual HD'}
              </button>
              <button
                type="button"
                onClick={handleDownloadStandaloneHtml}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#181513] hover:bg-[#332E2A] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Descargar 1 HTML (GitHub)</span>
              </button>
            </div>
          </div>

          {visualMenuSavedMsg && (
            <div className="p-3.5 rounded-xl bg-[#EEF6F0] border border-[#B7DBC2] text-[#2D6A4F] text-xs sm:text-sm font-semibold">
              {visualMenuSavedMsg}
            </div>
          )}

          <label className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#FAF7F2] border border-[#D8C9B8] cursor-pointer">
            <div>
              <div className="text-sm font-semibold text-[#1D1815]">
                Mostrar únicamente mis imágenes HD subidas
              </div>
              <div className="text-xs text-[#66584E]">
                Oculta las tarjetas de texto por defecto en los espacios donde aún no hayas subido
                imagen HD.
              </div>
            </div>
            <input
              type="checkbox"
              checked={draftHideDefaults}
              onChange={(e) => setDraftHideDefaults(e.target.checked)}
              className="w-4 h-4 accent-[#EB6B1D]"
            />
          </label>

          <div className="grid md:grid-cols-2 gap-6">
            {draftVisualSlots.map((slot, index) => {
              const isDefaultSlot = DEFAULT_VISUAL_MENU_SLOTS.some((d) => d.id === slot.id);
              return (
                <div
                  key={slot.id}
                  className="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={slot.title}
                        onChange={(e) =>
                          setDraftVisualSlots((prev) =>
                            prev.map((s) =>
                              s.id === slot.id ? { ...s, title: e.target.value } : s,
                            ),
                          )
                        }
                        className="flex-1 px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-bold text-[#1D1815]"
                      />
                      <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A4D44] shrink-0">
                        <input
                          type="checkbox"
                          checked={slot.enabled !== false}
                          onChange={(e) =>
                            setDraftVisualSlots((prev) =>
                              prev.map((s) =>
                                s.id === slot.id ? { ...s, enabled: e.target.checked } : s,
                              ),
                            )
                          }
                          className="accent-[#64101B]"
                        />
                        <span>Visible</span>
                      </label>
                    </div>

                    {slot.imageUrl ? (
                      <div className="rounded-xl overflow-hidden border border-[#E2D5C5] bg-[#FAF7F2]">
                        <img
                          src={slot.imageUrl}
                          alt={slot.title}
                          className="w-full max-h-64 object-contain mx-auto block"
                        />
                      </div>
                    ) : (
                      <div className="rounded-xl border border-dashed border-[#D8C9B8] bg-[#FAF7F2] py-10 px-4 text-center space-y-1">
                        <ImageIcon className="w-7 h-7 mx-auto text-[#8C7B6E]" />
                        <div className="text-xs font-semibold text-[#5A4D44]">
                          Espacio #{index + 1} · {isDefaultSlot ? 'Mostrando tarjeta visual base' : 'Sin imagen'}
                        </div>
                        <div className="text-[11px] text-[#8C7B6E]">
                          Sube tu imagen en HD o pega un enlace para reemplazar este bloque.
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-xs font-semibold cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>
                          {uploadingSlotId === slot.id ? 'Optimizando HD...' : 'Subir imagen HD'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            void handleUploadSlotImage(slot.id, e.target.files?.[0]);
                            e.target.value = '';
                          }}
                        />
                      </label>

                      {slot.imageUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraftVisualSlots((prev) =>
                              prev.map((s) => (s.id === slot.id ? { ...s, imageUrl: '' } : s)),
                            )
                          }
                          className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D8C9B8] text-xs font-medium text-[#64101B] hover:bg-[#FCEEEF]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Quitar imagen</span>
                        </button>
                      )}

                      {!isDefaultSlot && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraftVisualSlots((prev) => prev.filter((s) => s.id !== slot.id))
                          }
                          className="ml-auto text-xs font-semibold text-[#8C7B6E] hover:text-[#64101B]"
                        >
                          Eliminar espacio
                        </button>
                      )}
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-[#66584E] mb-1">
                        O pega enlace URL de imagen HD (opcional)
                      </label>
                      <input
                        type="url"
                        value={slot.imageUrl.startsWith('data:') ? '' : slot.imageUrl}
                        onChange={(e) =>
                          setDraftVisualSlots((prev) =>
                            prev.map((s) =>
                              s.id === slot.id ? { ...s, imageUrl: e.target.value } : s,
                            ),
                          )
                        }
                        placeholder={
                          slot.imageUrl.startsWith('data:')
                            ? 'Imagen HD cargada desde archivo local'
                            : 'https://.../pagina-menu-hd.jpg'
                        }
                        className="w-full px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() =>
                setDraftVisualSlots((prev) => [
                  ...prev,
                  {
                    id: `slot-extra-${Date.now()}`,
                    title: `Página ${prev.length + 1} · Hoja HD adicional`,
                    imageUrl: '',
                    enabled: true,
                  },
                ])
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D8C9B8] bg-white hover:bg-[#F2EAE0] text-xs font-semibold text-[#1D1815]"
            >
              <Plus className="w-4 h-4 text-[#EB6B1D]" />
              <span>Agregar otro espacio HD</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDraftVisualSlots(DEFAULT_VISUAL_MENU_SLOTS);
                setDraftHideDefaults(false);
              }}
              className="text-xs font-semibold text-[#66584E] hover:text-[#64101B] underline"
            >
              Restaurar espacios iniciales
            </button>
          </div>
        </div>
      )}

      {/* TAB 1: MENÚ RÁPIDO CON CÁPSULAS DE COLORES */}
      {activeTab === 'menu' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-6">
            {/* Quick Templates Bar */}
            <div className="bg-white border border-[#E2D5C5] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-base text-[#1D1815]">
                  Constructor Rápido con Cápsulas
                </h3>
                <p className="text-xs text-[#66584E]">
                  Marca con un clic las opciones disponibles hoy o agrega una nueva si no existe.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyTemplate('clasico')}
                  className="px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] hover:bg-[#EFE6DA] text-xs font-medium text-[#1D1815]"
                >
                  Plantilla Clásica
                </button>
                <button
                  type="button"
                  onClick={() => applyTemplate('colombiano')}
                  className="px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] hover:bg-[#EFE6DA] text-xs font-medium text-[#1D1815]"
                >
                  Día Colombiano
                </button>
                <button
                  type="button"
                  onClick={() => applyTemplate('fit')}
                  className="px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] hover:bg-[#EFE6DA] text-xs font-medium text-[#1D1815]"
                >
                  Bowl Fit
                </button>
              </div>
            </div>

            {/* Colored Capsule Categories */}
            {MENU_CATEGORIES.map((cat) => {
              const selectedList = draftMenu[cat.menuKey];
              const presetList = draftPresets[cat.presetKey];
              const activeNewColor = newColors[cat.presetKey] ?? cat.defaultColor;

              return (
                <div
                  key={cat.presetKey}
                  className="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm text-[#1D1815]">{cat.title}</h4>
                    <span className="text-xs font-mono-tabular text-[#66584E]">
                      {selectedList.length} seleccionadas
                    </span>
                  </div>

                  {/* Clickable Colored Capsules */}
                  <div className="flex flex-wrap gap-2">
                    {presetList.map((opt) => {
                      const isOn = selectedList.includes(opt.label);
                      const style = CAPSULE_COLORS[opt.colorKey] ?? CAPSULE_COLORS.naranja;
                      return (
                        <div key={opt.id} className="inline-flex items-center group">
                          <button
                            type="button"
                            onClick={() => toggleCapsule(cat.menuKey, opt.label)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-l-lg border text-xs font-medium transition-colors ${
                              isOn
                                ? `${style.activeBg} ${style.activeText} ${style.activeBorder}`
                                : `${style.idleBg} ${style.idleText} ${style.idleBorder} hover:opacity-90`
                            }`}
                          >
                            {isOn && <Check className="w-3.5 h-3.5 shrink-0" />}
                            <span>{opt.label}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              removeCustomCapsule(cat.menuKey, cat.presetKey, opt.label)
                            }
                            title={`Quitar "${opt.label}" de las cápsulas`}
                            aria-label={`Quitar ${opt.label}`}
                            className={`px-1.5 py-1.5 rounded-r-lg border border-l-0 text-xs transition-colors ${
                              isOn
                                ? `${style.activeBg} ${style.activeText} ${style.activeBorder} opacity-90 hover:opacity-100`
                                : `${style.idleBg} ${style.idleText} ${style.idleBorder} opacity-60 hover:opacity-100`
                            }`}
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Add Custom Option + Color Picker */}
                  <div className="pt-3 border-t border-[#F2EAE0] flex flex-wrap items-center gap-2.5">
                    <input
                      type="text"
                      value={newInputs[cat.presetKey] ?? ''}
                      onChange={(e) =>
                        setNewInputs((prev) => ({ ...prev, [cat.presetKey]: e.target.value }))
                      }
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addCustomCapsule(cat.menuKey, cat.presetKey, cat.defaultColor);
                        }
                      }}
                      placeholder={cat.placeholder}
                      className="flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs"
                    />

                    {/* Color Swatch Selector (Blanco, Naranja, Vinotinto, Negro) */}
                    <div className="flex items-center gap-1.5" role="group" aria-label="Color de cápsula">
                      {COLOR_KEYS.map((cKey) => (
                        <button
                          key={cKey}
                          type="button"
                          onClick={() =>
                            setNewColors((prev) => ({ ...prev, [cat.presetKey]: cKey }))
                          }
                          title={CAPSULE_COLORS[cKey].label}
                          aria-label={CAPSULE_COLORS[cKey].label}
                          style={{ backgroundColor: CAPSULE_COLORS[cKey].swatch }}
                          className={`w-5 h-5 rounded-full border border-[#C9C1B8] transition-transform ${
                            activeNewColor === cKey
                              ? 'ring-2 ring-offset-1 ring-[#181513] scale-110'
                              : 'opacity-75 hover:opacity-100'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        addCustomCapsule(cat.menuKey, cat.presetKey, cat.defaultColor)
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#181513] hover:bg-[#332E2A] text-white text-xs font-semibold whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Agregar y marcar</span>
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Notes */}
            <div className="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-2">
              <label className="block text-xs font-semibold text-[#5A2E1B]">
                Nota del día para clientes
              </label>
              <input
                type="text"
                value={draftMenu.notes}
                onChange={(e) => setDraftMenu((prev) => ({ ...prev, notes: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
              />
            </div>
          </div>

          {/* Right Column: Live Summary, Publish & WhatsApp Copy */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
            <div className="bg-[#181513] text-white rounded-xl p-5 space-y-4">
              <div>
                <div className="text-xs text-[#EB6B1D] font-semibold uppercase tracking-wider">
                  Vista previa lista para publicar
                </div>
                <h3 className="font-display text-xl font-bold mt-1">
                  Menú de Hoy · {getBogotaDateISO()}
                </h3>
              </div>

              <pre className="text-xs text-stone-200 whitespace-pre-wrap font-sans bg-white/5 border border-white/10 rounded-lg p-3.5 leading-relaxed">
                {buildWhatsappMenuText()}
              </pre>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handlePublishMenu}
                  disabled={busyAction === 'menu'}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {busyAction === 'menu' ? 'Publicando...' : 'Publicar Menú de Hoy'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(buildWhatsappMenuText());
                    setCopiedMenuWhatsapp(true);
                    setTimeout(() => setCopiedMenuWhatsapp(false), 2200);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 hover:bg-white/10 text-white text-xs font-medium transition-colors"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>
                    {copiedMenuWhatsapp
                      ? 'Menú copiado para WhatsApp'
                      : 'Copiar texto para WhatsApp'}
                  </span>
                </button>
              </div>

              {menuSavedMsg && (
                <div className="space-y-1.5">
                  <p className="text-xs text-emerald-300 font-medium">{menuSavedMsg}</p>
                  {onBackToPortal && (
                    <button
                      type="button"
                      onClick={onBackToPortal}
                      className="text-xs font-semibold text-[#EB6B1D] underline"
                    >
                      Ver publicado en Menú de Hoy →
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: CLIENTES & TIQUETERAS */}
      {activeTab === 'clientes' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Register Client Form */}
          <form
            onSubmit={handleCreateClient}
            className="lg:col-span-4 bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[#64101B]" />
              <h3 className="font-display text-xl font-bold text-[#1D1815]">
                Registrar Cliente y Plan
              </h3>
            </div>
            <p className="text-xs text-[#66584E]">
              Crea una tiquetera de 10 almuerzos ({formatCOP(CATATUMBO_INFO.planPrice)}) con código
              único de tarjeta y proteína extra de regalo.
            </p>

            <div>
              <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                Nombre completo
              </label>
              <input
                required
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Ej. Andrés Felipe Ruiz"
                className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                Número celular
              </label>
              <input
                required
                type="tel"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="312 456 7890"
                className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                Código único de tarjeta (opcional)
              </label>
              <input
                type="text"
                value={clientCode}
                onChange={(e) => setClientCode(e.target.value)}
                placeholder="Aleatorio automático (ej. CAT-1235-TRE)"
                className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-mono-tabular"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                Dirección frecuente (sugerida en la lupa de domicilio)
              </label>
              <input
                type="text"
                value={clientAddress}
                onChange={(e) => setClientAddress(e.target.value)}
                placeholder="Ej. Calle 63 #9-42, Piso 4"
                className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                Notas (opcional)
              </label>
              <input
                type="text"
                value={clientNotes}
                onChange={(e) => setClientNotes(e.target.value)}
                placeholder="Ej. Sin cilantro en la ensalada"
                className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={busyAction === 'create-client'}
              className="w-full py-2.5 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-sm font-semibold transition-colors disabled:opacity-60"
            >
              {busyAction === 'create-client'
                ? 'Registrando...'
                : 'Registrar Plan (10 Almuerzos)'}
            </button>
          </form>

          {/* Clients Table */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[220px]">
                  <Search className="w-4 h-4 text-[#8C7B6E] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={clientSearch}
                    onChange={(e) => setClientSearch(e.target.value)}
                    placeholder="Filtrar por nombre, teléfono o código CAT-1235-TRE"
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg">
                  {(['todos', 'activo', 'agotado'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setClientFilter(f)}
                      className={`px-3 py-1 rounded-md text-xs font-medium capitalize ${
                        clientFilter === f ? 'bg-white text-[#1D1815]' : 'text-[#66584E]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-[#66584E] border-b border-[#E2D5C5]">
                      <th className="py-2.5 pr-3 font-semibold">Código</th>
                      <th className="py-2.5 pr-3 font-semibold">Cliente</th>
                      <th className="py-2.5 pr-3 font-semibold text-right">Saldo</th>
                      <th className="py-2.5 pr-3 font-semibold">Prot. Extra</th>
                      <th className="py-2.5 font-semibold text-right">Control Tiquetera</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredClients.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-xs text-[#66584E]">
                          No hay clientes que coincidan con la búsqueda.
                        </td>
                      </tr>
                    ) : (
                      filteredClients.map((c) => (
                        <tr key={c.id} className="border-b border-[#FAF7F2] hover:bg-[#FAF7F2]/70">
                          <td className="py-3 pr-3 font-mono-tabular font-semibold text-[#64101B] whitespace-nowrap">
                            {c.cardCode}
                          </td>
                          <td className="py-3 pr-3">
                            <div className="font-medium text-[#1D1815]">{c.name}</div>
                            <div className="text-xs text-[#66584E] font-mono-tabular">
                              {c.phone}
                              {c.address ? ` · ${c.address}` : ''}
                              {c.notes ? ` · ${c.notes}` : ''}
                            </div>
                          </td>
                          <td className="py-3 pr-3 text-right font-mono-tabular font-bold whitespace-nowrap">
                            <span
                              className={
                                c.remainingLunches === 0 ? 'text-[#64101B]' : 'text-[#1D1815]'
                              }
                            >
                              {c.remainingLunches}
                            </span>{' '}
                            <span className="text-xs font-normal text-[#66584E]">
                              / {c.totalLunches}
                            </span>
                          </td>
                          <td className="py-3 pr-3 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => void onToggleBonusProtein(c.cardCode)}
                              className={`inline-flex items-center gap-1 text-xs font-medium underline-offset-2 hover:underline ${
                                c.bonusProteinAvailable ? 'text-[#2D6A4F]' : 'text-[#8C7B6E]'
                              }`}
                            >
                              <Gift className="w-3.5 h-3.5" />
                              <span>{c.bonusProteinAvailable ? 'Disponible' : 'Usada'}</span>
                            </button>
                          </td>
                          <td className="py-3 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={c.remainingLunches <= 0}
                                onClick={() =>
                                  void onRedeemLunch(c.cardCode, false, 'Bowl tradicional')
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs font-semibold disabled:opacity-40"
                              >
                                <Minus className="w-3 h-3" />
                                <span>1 Almuerzo</span>
                              </button>
                              <button
                                type="button"
                                title="Renueva el plan asignando un nuevo código único de tarjeta"
                                onClick={() => void onRenewPlan(c.cardCode)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#181513] hover:bg-[#332E2A] text-white text-xs font-semibold"
                              >
                                <Plus className="w-3 h-3" />
                                <span>Renovar</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setSelectedHistoryCode(
                                    selectedHistoryCode === c.cardCode ? null : c.cardCode,
                                  )
                                }
                                aria-label={`Ver historial de ${c.name}`}
                                className="p-1.5 rounded-md border border-[#D8C9B8] text-[#5A2E1B] hover:bg-[#F2EAE0]"
                              >
                                <History className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {selectedHistoryCode && (
              <div className="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-sm text-[#1D1815]">
                    Movimientos de la tarjeta{' '}
                    <span className="font-mono-tabular text-[#64101B]">{selectedHistoryCode}</span>
                  </h4>
                  <button
                    type="button"
                    onClick={() => setSelectedHistoryCode(null)}
                    className="text-xs text-[#66584E] hover:text-[#1D1815]"
                  >
                    Cerrar
                  </button>
                </div>
                <div className="space-y-2">
                  {transactions
                    .filter((tx) => tx.cardCode === selectedHistoryCode)
                    .map((tx) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between text-xs py-1.5 border-b border-[#FAF7F2] last:border-0"
                      >
                        <div>
                          <span className="font-mono-tabular text-[#66584E] mr-2">
                            {new Date(tx.timestamp).toLocaleDateString('es-CO')}
                          </span>
                          <span className="text-[#1D1815]">{tx.note}</span>
                        </div>
                        <div className="font-mono-tabular font-semibold">
                          <span className={tx.delta < 0 ? 'text-[#64101B]' : 'text-[#2D6A4F]'}>
                            {tx.delta > 0 ? `+${tx.delta}` : tx.delta}
                          </span>{' '}
                          · Saldo {tx.balanceAfter}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: PEDIDOS Y DOMICILIOS */}
      {activeTab === 'pedidos' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-white border border-[#E2D5C5] rounded-xl p-8 text-center text-sm text-[#66584E]">
              No hay reservas a domicilio registradas todavía.
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-[#E2D5C5] rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#66584E]">
                    <span className="font-mono-tabular font-bold text-[#64101B]">
                      {order.orderCode}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Entrega: {order.deliveryTime}</span>
                    <span aria-hidden="true">·</span>
                    <span>Estado: {ORDER_STATUS_LABELS[order.status]}</span>
                    {order.planCardCode && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular font-semibold text-[#1D1815]">
                          Plan {order.planCardCode}
                        </span>
                      </>
                    )}
                    {order.paymentReference && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular text-[#64101B]">
                          Ref: {order.paymentReference}
                        </span>
                      </>
                    )}
                  </div>

                  <h4 className="font-semibold text-base text-[#1D1815]">
                    {order.customerName} ·{' '}
                    <span className="font-mono-tabular text-sm font-normal">
                      {order.customerPhone}
                    </span>
                  </h4>
                  <p className="text-xs text-[#4B3F37]">
                    {order.deliveryAddress} ({order.deliveryNeighborhood})
                    {order.notes ? ` · Nota: ${order.notes}` : ''}
                  </p>
                  <div className="pt-1 space-y-1">
                    {order.items.map((it) => (
                      <div key={it.id} className="text-xs text-[#66584E]">
                        <strong className="text-[#1D1815]">
                          {it.quantity}x {it.name}
                        </strong>
                        {it.details ? ` — ${it.details}` : ''}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div className="text-right mr-3">
                    <div className="text-xs text-[#66584E]">Total</div>
                    <div className="font-mono-tabular font-bold text-base text-[#64101B]">
                      {order.paymentMethod === 'plan_tiquetera'
                        ? 'Sin costo · Plan'
                        : `${formatCOP(order.totalCOP)} + envío`}
                    </div>
                  </div>

                  {order.paymentMethod !== 'plan_tiquetera' && (
                    <div className="flex flex-wrap items-center gap-1.5 bg-[#FAF7F2] border border-[#E2D5C5] rounded-lg px-2.5 py-1.5">
                      <input
                        type="number"
                        min="0"
                        step="500"
                        value={deliveryFees[order.id] ?? ''}
                        onChange={(e) =>
                          setDeliveryFees((prev) => ({ ...prev, [order.id]: e.target.value }))
                        }
                        placeholder="Envío $"
                        aria-label={`Valor domicilio para ${order.orderCode}`}
                        className="w-24 px-2 py-1 rounded border border-[#D8C9B8] bg-white text-xs font-mono-tabular"
                      />
                      <a
                        href={`https://wa.me/${
                          normalizePhone(order.customerPhone).startsWith('57')
                            ? normalizePhone(order.customerPhone)
                            : `57${normalizePhone(order.customerPhone)}`
                        }?text=${encodeURIComponent(
                          (() => {
                            const fee = Number(deliveryFees[order.id] || 0);
                            const total = order.totalCOP + fee;
                            return fee > 0
                              ? `Hola ${order.customerName}, recibimos tu pedido ${order.orderCode} en Catatumbo. Plato: ${formatCOP(order.totalCOP)} + Domicilio: ${formatCOP(fee)} = Total a pagar: ${formatCOP(total)}. ¿Nos confirmas para despacharlo?`
                              : `Hola ${order.customerName}, recibimos tu pedido ${order.orderCode} en Catatumbo (${formatCOP(order.totalCOP)} + domicilio según dirección: ${order.deliveryAddress}). En un momento te confirmamos el valor del envío.`;
                          })(),
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs font-semibold whitespace-nowrap"
                      >
                        <Send className="w-3 h-3" />
                        <span>Responder WhatsApp</span>
                      </a>
                    </div>
                  )}

                  {order.paymentMethod === 'plan_tiquetera' &&
                    order.planCardCode &&
                    !order.planDeducted && (
                      <button
                        type="button"
                        onClick={() => void onDeductOrderFromPlan(order)}
                        className="px-3 py-2 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-xs font-semibold whitespace-nowrap"
                      >
                        Descontar de {order.planCardCode}
                      </button>
                    )}

                  {order.planDeducted && (
                    <span className="text-xs font-semibold text-[#2D6A4F] px-2">
                      Plan descontado
                    </span>
                  )}

                  <select
                    aria-label={`Estado pedido ${order.orderCode}`}
                    value={order.status}
                    onChange={(e) =>
                      void onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    className="px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-medium"
                  >
                    <option value="pendiente">Pendiente</option>
                    <option value="preparando">En preparación</option>
                    <option value="en_camino">En camino</option>
                    <option value="entregado">Entregado</option>
                    <option value="cancelado">Cancelado</option>
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 4: GASTOS DIARIOS, INVENTARIO, SALARIOS Y FACTURAS DEL MES */}
      {activeTab === 'gastos' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <form
            onSubmit={handleCreateExpense}
            className="lg:col-span-4 bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-[#64101B]" />
              <h3 className="font-display text-xl font-bold text-[#1D1815]">
                Registrar Gasto o Factura
              </h3>
            </div>
            <p className="text-xs text-[#66584E]">
              Anota tus gastos diarios, reposición de inventario, salarios y facturas a pagar con
              fecha límite del mes.
            </p>

            <div>
              <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                Categoría
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {(Object.keys(EXPENSE_CATEGORY_LABELS) as ExpenseCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setExpCategory(cat);
                      if (cat === 'factura') {
                        setExpStatus('pendiente');
                      } else {
                        setExpStatus('pagado');
                      }
                    }}
                    className={`px-2.5 py-2 rounded-lg border text-xs font-semibold text-left transition-colors ${
                      expCategory === cat
                        ? 'bg-[#181513] text-white border-[#181513]'
                        : 'bg-[#FAF7F2] text-[#4B3F37] border-[#D8C9B8] hover:bg-[#EFE6DA]'
                    }`}
                  >
                    {EXPENSE_CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">Fecha</label>
                <input
                  required
                  type="date"
                  value={expDate}
                  onChange={(e) => setExpDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                  Monto (COP)
                </label>
                <input
                  required
                  type="number"
                  min="100"
                  step="100"
                  value={expAmount}
                  onChange={(e) => setExpAmount(e.target.value)}
                  placeholder="Ej. 85000"
                  className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-mono-tabular"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                Descripción
              </label>
              <input
                required
                type="text"
                value={expDescription}
                onChange={(e) => setExpDescription(e.target.value)}
                placeholder={
                  expCategory === 'factura'
                    ? 'Ej. Factura de energía / Arriendo'
                    : expCategory === 'inventario'
                      ? 'Ej. Compra proteína, verduras y envases'
                      : expCategory === 'salario'
                        ? 'Ej. Turno cocina / Domiciliario'
                        : 'Ej. Hielo, gas, bolsas'
                }
                className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                  {expCategory === 'factura'
                    ? 'Fecha límite del mes'
                    : 'Fecha límite (opcional)'}
                </label>
                <input
                  required={expCategory === 'factura'}
                  type="date"
                  value={expDueDate}
                  onChange={(e) => setExpDueDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">Estado</label>
                <select
                  value={expStatus}
                  onChange={(e) => setExpStatus(e.target.value as ExpenseStatus)}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-semibold"
                >
                  <option value="pagado">Pagado</option>
                  <option value="pendiente">Pendiente por pagar</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                Notas (opcional)
              </label>
              <input
                type="text"
                value={expNotes}
                onChange={(e) => setExpNotes(e.target.value)}
                placeholder="Proveedor, referencia, observaciones..."
                className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={busyAction === 'create-expense'}
              className="w-full py-2.5 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-sm font-semibold transition-colors disabled:opacity-60"
            >
              {busyAction === 'create-expense' ? 'Guardando...' : 'Guardar Movimiento'}
            </button>
          </form>

          {/* Summary & Ledger */}
          <div className="lg:col-span-8 space-y-4">
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="bg-white border border-[#E2D5C5] rounded-xl p-4">
                <div className="text-xs text-[#66584E]">
                  Total ({expFilterMonth === 'todos' ? 'Histórico' : expFilterMonth})
                </div>
                <div className="font-mono-tabular text-xl font-bold text-[#1D1815] mt-1">
                  {formatCOP(monthTotalSpent)}
                </div>
              </div>
              <div className="bg-white border border-[#E2D5C5] rounded-xl p-4">
                <div className="text-xs text-[#66584E]">Inventario y Salarios</div>
                <div className="font-mono-tabular text-xl font-bold text-[#EB6B1D] mt-1">
                  {formatCOP(monthInventorySalaryTotal)}
                </div>
              </div>
              <div className="bg-white border border-[#E6B8BE] rounded-xl p-4">
                <div className="text-xs text-[#64101B] font-semibold">
                  Facturas por pagar ({pendingBills.length})
                </div>
                <div className="font-mono-tabular text-xl font-bold text-[#64101B] mt-1">
                  {formatCOP(pendingBillsTotal)}
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg">
                  {(
                    [
                      { id: 'todas', label: 'Todas' },
                      { id: 'gasto_diario', label: 'Diarios' },
                      { id: 'inventario', label: 'Inventario' },
                      { id: 'salario', label: 'Salarios' },
                      { id: 'factura', label: 'Facturas' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setExpFilterCategory(f.id)}
                      className={`px-3 py-1 rounded-md text-xs font-medium ${
                        expFilterCategory === f.id
                          ? 'bg-white text-[#1D1815]'
                          : 'text-[#66584E]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="month"
                    value={expFilterMonth === 'todos' ? currentMonthISO : expFilterMonth}
                    onChange={(e) => setExpFilterMonth(e.target.value || currentMonthISO)}
                    aria-label="Filtrar por mes"
                    className="px-2.5 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setExpFilterMonth((m) => (m === 'todos' ? currentMonthISO : 'todos'))
                    }
                    className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium ${
                      expFilterMonth === 'todos'
                        ? 'bg-[#181513] text-white border-[#181513]'
                        : 'bg-[#FAF7F2] text-[#4B3F37] border-[#D8C9B8]'
                    }`}
                  >
                    Ver todos
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-xs text-[#66584E] border-b border-[#E2D5C5]">
                      <th className="py-2.5 pr-3 font-semibold">Fecha</th>
                      <th className="py-2.5 pr-3 font-semibold">Categoría</th>
                      <th className="py-2.5 pr-3 font-semibold">Detalle / Fecha límite</th>
                      <th className="py-2.5 pr-3 font-semibold text-right">Monto</th>
                      <th className="py-2.5 text-right font-semibold">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredExpenses.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-xs text-[#66584E]">
                          No hay gastos ni facturas registradas para este filtro.
                        </td>
                      </tr>
                    ) : (
                      filteredExpenses.map((exp) => {
                        const isOverdue =
                          exp.status === 'pendiente' && Boolean(exp.dueDate) && exp.dueDate! < todayISO;
                        return (
                          <tr
                            key={exp.id}
                            className="border-b border-[#FAF7F2] hover:bg-[#FAF7F2]/70"
                          >
                            <td className="py-3 pr-3 font-mono-tabular text-xs text-[#66584E] whitespace-nowrap">
                              {exp.dateISO}
                            </td>
                            <td className="py-3 pr-3 whitespace-nowrap">
                              <span
                                className={`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${
                                  exp.category === 'factura'
                                    ? 'bg-[#FCEEEF] text-[#64101B]'
                                    : exp.category === 'inventario'
                                      ? 'bg-[#FFF3EA] text-[#9A3E08]'
                                      : exp.category === 'salario'
                                        ? 'bg-[#EFECE8] text-[#181513]'
                                        : 'bg-[#F2EAE0] text-[#4B3F37]'
                                }`}
                              >
                                {EXPENSE_CATEGORY_LABELS[exp.category]}
                              </span>
                            </td>
                            <td className="py-3 pr-3">
                              <div className="font-medium text-[#1D1815]">{exp.description}</div>
                              <div className="flex flex-wrap items-center gap-2 text-xs text-[#66584E]">
                                {exp.dueDate && (
                                  <span
                                    className={`inline-flex items-center gap-1 font-mono-tabular ${
                                      isOverdue
                                        ? 'text-[#64101B] font-semibold'
                                        : 'text-[#5A2E1B]'
                                    }`}
                                  >
                                    <CalendarClock className="w-3 h-3" />
                                    Límite: {exp.dueDate}
                                    {isOverdue ? ' (Vencida)' : ''}
                                  </span>
                                )}
                                {exp.notes && <span>· {exp.notes}</span>}
                              </div>
                            </td>
                            <td className="py-3 pr-3 text-right font-mono-tabular font-bold text-[#1D1815] whitespace-nowrap">
                              {formatCOP(exp.amountCOP)}
                            </td>
                            <td className="py-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => void onToggleExpenseStatus(exp.id)}
                                  className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                                    exp.status === 'pagado'
                                      ? 'bg-[#EEF6F0] text-[#2D6A4F] border-[#B7DBC2]'
                                      : 'bg-[#FFF3EA] text-[#9A3E08] border-[#F3C8A8]'
                                  }`}
                                >
                                  {exp.status === 'pagado' ? 'Pagado' : 'Pendiente'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => void onDeleteExpense(exp.id)}
                                  aria-label={`Eliminar ${exp.description}`}
                                  className="p-1.5 rounded-md text-[#8C7B6E] hover:text-[#64101B] hover:bg-[#FCEEEF]"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: MÉTODOS DE PAGO DE CATATUMBO */}
      {activeTab === 'pagos' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSavePayments}
            className="lg:col-span-7 bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-5"
          >
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#64101B]" />
              <h3 className="font-display text-xl font-bold text-[#1D1815]">
                Métodos de Pago de Catatumbo
              </h3>
            </div>
            <p className="text-xs text-[#66584E] leading-relaxed">
              Marca en el menú admin cuál método de pago de tu celular quieres mostrar al cliente
              cuando pida domicilio sin plan. Los pedidos con <strong>Plan Tiquetera</strong>{' '}
              siguen siendo sin costo.
            </p>

            {/* Llave BBVA Card */}
            <div
              className={`rounded-xl border p-4 space-y-3 transition-colors ${
                draftShowBbva
                  ? 'border-[#181513] bg-[#FAF7F2]'
                  : 'border-[#E2D5C5] bg-white opacity-75'
              }`}
            >
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <div className="font-semibold text-sm text-[#1D1815]">
                    Llave BBVA (<span className="font-mono-tabular">@bbva</span>)
                  </div>
                  <div className="text-xs text-[#66584E]">
                    Mostrar la llave BBVA al cliente en Pedir Domicilio
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={draftShowBbva}
                  onChange={(e) => setDraftShowBbva(e.target.checked)}
                  className="w-4 h-4 accent-[#EB6B1D]"
                />
              </label>

              <div>
                <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                  Llave BBVA
                </label>
                <input
                  type="text"
                  value={draftBbvaKey}
                  onChange={(e) => setDraftBbvaKey(e.target.value)}
                  placeholder="@bbva3147643790"
                  className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-white text-sm font-mono-tabular"
                />
              </div>
            </div>

            {/* Nequi Card */}
            <div
              className={`rounded-xl border p-4 space-y-3 transition-colors ${
                draftShowNequi
                  ? 'border-[#64101B] bg-[#FCEEEF]/40'
                  : 'border-[#E2D5C5] bg-white opacity-75'
              }`}
            >
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <div>
                  <div className="font-semibold text-sm text-[#1D1815]">
                    Nequi (Número celular)
                  </div>
                  <div className="text-xs text-[#66584E]">
                    Mostrar el número Nequi de tu celular al cliente en Pedir Domicilio
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={draftShowNequi}
                  onChange={(e) => setDraftShowNequi(e.target.checked)}
                  className="w-4 h-4 accent-[#EB6B1D]"
                />
              </label>

              <div>
                <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                  Número Nequi
                </label>
                <input
                  type="text"
                  value={draftNequiNumber}
                  onChange={(e) => setDraftNequiNumber(e.target.value)}
                  placeholder="314 764 3790"
                  className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-white text-sm font-mono-tabular"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={busyAction === 'save-payments'}
                className="px-5 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors disabled:opacity-60"
              >
                {busyAction === 'save-payments'
                  ? 'Guardando...'
                  : 'Guardar y Mostrar al Cliente'}
              </button>
              {paymentSavedMsg && (
                <span className="text-xs font-semibold text-[#2D6A4F]">{paymentSavedMsg}</span>
              )}
            </div>
          </form>

          {/* Live Customer View Preview */}
          <div className="lg:col-span-5 bg-[#181513] text-white rounded-xl p-6 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#EB6B1D]">
              Vista previa en el celular del cliente
            </div>
            <h4 className="font-display text-xl font-bold">
              Así ve el pago un cliente Sin Plan
            </h4>

            <div className="bg-[#FAF7F2] text-[#181513] rounded-xl p-4 space-y-3 text-xs">
              <div className="font-bold text-sm text-[#181513]">
                Medios de pago habilitados por Catatumbo:
              </div>
              {!draftShowBbva && !draftShowNequi ? (
                <p className="text-[#66584E]">
                  No hay medios marcados todavía. Marca Llave BBVA y/o Nequi a la izquierda para
                  que aparezcan aquí.
                </p>
              ) : (
                <div className="space-y-2">
                  {draftShowBbva && (
                    <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#D8C9B8]">
                      <div>
                        <span className="text-[11px] uppercase font-bold text-[#64101B] block">
                          Llave BBVA
                        </span>
                        <span className="font-mono-tabular text-sm font-bold">
                          {draftBbvaKey || CATATUMBO_INFO.bbvaHandle}
                        </span>
                      </div>
                      <span className="px-2 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold">
                        Copiar
                      </span>
                    </div>
                  )}
                  {draftShowNequi && (
                    <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#D8C9B8]">
                      <div>
                        <span className="text-[11px] uppercase font-bold text-[#EB6B1D] block">
                          Nequi
                        </span>
                        <span className="font-mono-tabular text-sm font-bold">
                          {draftNequiNumber || CATATUMBO_INFO.nequiNumber}
                        </span>
                      </div>
                      <span className="px-2 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold">
                        Copiar
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: GOOGLE SHEETS (codigo.gs) & DEPLOY GITHUB PAGES / VERCEL */}
      {activeTab === 'sheets' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Connection & Export Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-[#1D1815]">
                Conexión con Google Sheets
              </h3>
              <p className="text-xs text-[#66584E] leading-relaxed">
                Pega aquí la URL de implementación web de tu Apps Script (termina en{' '}
                <span className="font-mono-tabular">/exec</span>). Mientras esté vacía, el portal
                funciona en modo local con almacenamiento en el navegador.
              </p>

              <div>
                <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                  URL de Aplicación Web (Apps Script)
                </label>
                <input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#5A2E1B] mb-1">
                  PIN de Administrador
                </label>
                <input
                  type="text"
                  value={pinConfigInput}
                  onChange={(e) => setPinConfigInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={async () => {
                    await onSaveSettings(urlInput.trim(), pinConfigInput.trim() || '1990');
                    setSyncMessage('Configuración guardada.');
                  }}
                  className="px-4 py-2 rounded-lg bg-[#181513] text-white text-xs font-semibold"
                >
                  Guardar configuración
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!urlInput.trim()) {
                      setSyncMessage('Primero pega la URL /exec de Apps Script.');
                      return;
                    }
                    setSyncMessage('Probando conexión...');
                    const ping = await callAppsScriptGet(urlInput.trim(), 'ping');
                    if (ping.ok) {
                      await onSaveSettings(urlInput.trim(), pinConfigInput.trim() || '1990');
                      const syncRes = await onSyncFromSheets();
                      setSyncMessage(syncRes.message);
                    } else {
                      setSyncMessage(`Error: ${ping.error}`);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#EB6B1D] text-white text-xs font-semibold"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Probar y sincronizar</span>
                </button>
              </div>

              {syncMessage && (
                <p className="text-xs font-medium text-[#64101B]">{syncMessage}</p>
              )}
              {lastSyncAt && (
                <p className="text-[11px] text-[#66584E] font-mono-tabular">
                  Última sincronización: {new Date(lastSyncAt).toLocaleString('es-CO')}
                </p>
              )}
            </div>

            {/* Standalone HTML Export for GitHub Pages -> Vercel catatumbo.app */}
            <div className="bg-[#64101B] text-white rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#EB6B1D]" />
                <h3 className="font-display text-xl font-bold">
                  HTML único para GitHub Pages y catatumbo.app
                </h3>
              </div>
              <p className="text-xs text-rose-100 leading-relaxed">
                Descarga <strong>1 solo archivo</strong>{' '}
                <span className="font-mono-tabular font-semibold">index.html</span> autocontenido
                (con tu URL de Apps Script y tus imágenes HD de menú ya incrustadas). Súbelo directo
                a tu repositorio de GitHub (GitHub Pages, 0 carpetas) o Vercel bajo{' '}
                <strong>catatumbo.app</strong>.
              </p>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleDownloadStandaloneHtml}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar 1 solo index.html para GitHub / Vercel</span>
                </button>

                <a
                  href={`${import.meta.env.BASE_URL}deploy/catatumbo-github-pages.zip`}
                  download="catatumbo-github-pages.zip"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#181513] hover:bg-black text-white text-sm font-semibold border border-white/20 transition-colors"
                >
                  <Download className="w-4 h-4 text-[#EB6B1D]" />
                  <span>Descargar proyecto completo (.zip con carpetas para GitHub Pages)</span>
                </a>
              </div>

              <ol className="text-xs text-rose-100 space-y-1.5 pt-2 border-t border-white/15 list-decimal pl-4">
                <li>Crea una hoja de cálculo en Google Sheets y abre Extensiones → Apps Script.</li>
                <li>Pega el archivo <span className="font-mono-tabular">codigo.gs</span> y ejecuta <span className="font-mono-tabular">initDatabase</span> una vez.</li>
                <li>Implementar → Nueva implementación → Aplicación web (acceso: Cualquier persona).</li>
                <li>Pega la URL <span className="font-mono-tabular">/exec</span> arriba y descarga tu <span className="font-mono-tabular">index.html</span> único o el <strong>.zip con todas las carpetas</strong> para GitHub Pages.</li>
              </ol>
            </div>
          </div>

          {/* codigo.gs Viewer */}
          <div className="lg:col-span-7 bg-[#181513] text-white rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#EB6B1D]" />
                <h3 className="font-mono-tabular text-sm font-semibold">codigo.gs (Google Apps Script)</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard.writeText(CODIGO_GS_SOURCE);
                    setCopiedGs(true);
                    setTimeout(() => setCopiedGs(false), 2400);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedGs ? 'Copiado' : 'Copiar codigo.gs'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const blob = new Blob([CODIGO_GS_SOURCE], {
                      type: 'text/plain;charset=utf-8',
                    });
                    const href = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = href;
                    a.download = 'codigo.gs';
                    a.click();
                    URL.revokeObjectURL(href);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-xs font-semibold"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar</span>
                </button>
              </div>
            </div>

            <pre className="text-[11px] leading-relaxed font-mono-tabular text-stone-200 overflow-x-auto max-h-[540px] bg-black/30 rounded-lg p-4">
              {CODIGO_GS_SOURCE}
            </pre>

            <div className="flex items-center justify-between text-xs text-stone-400 pt-1">
              <span>Crea automáticamente 6 pestañas en Google Sheets.</span>
              <a
                href={`${import.meta.env.BASE_URL}deploy/codigo.gs`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#EB6B1D] hover:underline"
              >
                <span>Abrir archivo directo</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
