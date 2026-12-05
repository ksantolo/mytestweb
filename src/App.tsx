import { useEffect, useState } from 'react';
import { AdminConsole } from './components/AdminConsole';
import { CatatumboWordmark } from './components/CatatumboArtwork';
import { DailyMenuHero } from './components/DailyMenuHero';
import { Navbar, type MainSection } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { OrderQueueSection } from './components/OrderQueueSection';
import { PlanLookupSection } from './components/PlanLookupSection';
import { RegularMenuTab } from './components/RegularMenuTab';
import { CATATUMBO_INFO } from './data/catatumboCatalog';
import {
  callAppsScriptGet,
  callAppsScriptPost,
  createTransaction,
  generateCardCode,
  isBogotaToday,
  loadLocalState,
  mergeRemoteBootstrap,
  saveLocalState,
} from './services/portalStore';
import type {
  CartItem,
  ClientPlan,
  DailyMenu,
  ExpenseRecord,
  MenuPresets,
  OrderReservation,
  OrderStatus,
  PortalState,
  VisualMenuSlot,
} from './types/catatumbo';

export default function App() {
  const [state, setState] = useState<PortalState>(() => loadLocalState());
  const [activeSection, setActiveSection] = useState<MainSection>('menu-hoy');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [drawerWithPlan, setDrawerWithPlan] = useState(false);
  const [activePlanForOrder, setActivePlanForOrder] = useState<ClientPlan | null>(null);
  const [toast, setToast] = useState<string>('');

  useEffect(() => {
    saveLocalState(state);
  }, [state]);

  useEffect(() => {
    if (!state.settings.appsScriptUrl.trim()) return;
    let cancelled = false;
    void (async () => {
      const res = await callAppsScriptGet(state.settings.appsScriptUrl, 'bootstrap');
      if (!cancelled && res.ok && res.data && typeof res.data === 'object') {
        const remote = res.data as Record<string, unknown>;
        if (remote.ok) {
          setState((prev) => mergeRemoteBootstrap(prev, remote as Partial<PortalState>));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [state.settings.appsScriptUrl]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  const handleNavigate = (section: MainSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDelivery = (withPlan = false) => {
    setDrawerWithPlan(withPlan);
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSubmitOrder = async (
    order: OrderReservation,
    matchedPlan: ClientPlan | null,
  ) => {
    const usesBonusProtein = order.items.some((it) => it.bowlSelection?.useBonusProtein);
    const planBowlsCount = Math.max(
      1,
      order.items
        .filter((it) => it.isCoveredByPlan)
        .reduce((sum, it) => sum + it.quantity, 0),
    );
    const shouldCrossDeduct =
      order.paymentMethod === 'plan_tiquetera' &&
      matchedPlan !== null &&
      matchedPlan.remainingLunches >= planBowlsCount;

    setState((prev) => {
      let nextClients = prev.clients;
      let nextTxs = prev.transactions;

      if (shouldCrossDeduct && matchedPlan) {
        let updatedClient: ClientPlan | null = null;
        nextClients = prev.clients.map((c) => {
          if (c.cardCode.toUpperCase() !== matchedPlan.cardCode.toUpperCase()) return c;
          const nextSaldo = Math.max(0, c.remainingLunches - planBowlsCount);
          updatedClient = {
            ...c,
            remainingLunches: nextSaldo,
            bonusProteinAvailable: usesBonusProtein ? false : c.bonusProteinAvailable,
            status: nextSaldo > 0 ? 'activo' : 'agotado',
            updatedAt: new Date().toISOString(),
          };
          return updatedClient;
        });

        if (updatedClient) {
          const tx = createTransaction(
            updatedClient,
            'consumo',
            -planBowlsCount,
            (updatedClient as ClientPlan).remainingLunches,
            `${planBowlsCount}x almuerzo(s)${usesBonusProtein ? ' + proteína extra gratis' : ''}`,
            order.id,
          );
          nextTxs = [tx, ...prev.transactions];
        }
      }

      return {
        ...prev,
        orders: [order, ...prev.orders],
        clients: nextClients,
        transactions: nextTxs,
      };
    });

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(state.settings.appsScriptUrl, 'createOrder', order);
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
      if (shouldCrossDeduct && matchedPlan) {
        const deductRes = await callAppsScriptPost(
          state.settings.appsScriptUrl,
          'deductOrderFromPlan',
          {
            orderId: order.id,
            cardCode: matchedPlan.cardCode,
            count: planBowlsCount,
            useBonusProtein: usesBonusProtein,
          },
        );
        if (deductRes.ok && deductRes.data && typeof deductRes.data === 'object') {
          setState((prev) => mergeRemoteBootstrap(prev, deductRes.data as Partial<PortalState>));
        }
      }
    }

    showToast(
      shouldCrossDeduct && matchedPlan
        ? `Pedido ${order.orderCode} cruzado con plan ${matchedPlan.cardCode} (-${planBowlsCount}).`
        : `Pedido ${order.orderCode} registrado.`,
    );
  };

  const handleRegisterClient = async (data: {
    name: string;
    phone: string;
    cardCode: string;
    address: string;
    notes: string;
  }) => {
    const now = new Date().toISOString();
    const newClient: ClientPlan = {
      id: `cli-${Date.now()}`,
      cardCode: data.cardCode.toUpperCase(),
      name: data.name,
      phone: data.phone,
      totalLunches: CATATUMBO_INFO.planLunchesCount,
      remainingLunches: CATATUMBO_INFO.planLunchesCount,
      bonusProteinAvailable: true,
      status: 'activo',
      createdAt: now,
      updatedAt: now,
      address: data.address,
      notes: data.notes,
    };

    const tx = createTransaction(
      newClient,
      'compra_plan',
      10,
      10,
      'Activación Plan 10 Almuerzos ($179.900)',
    );

    setState((prev) => ({
      ...prev,
      clients: [newClient, ...prev.clients],
      transactions: [tx, ...prev.transactions],
    }));

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(
        state.settings.appsScriptUrl,
        'registerClient',
        newClient,
      );
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
    showToast(`Cliente ${newClient.name} registrado (${newClient.cardCode}).`);
  };

  const handleRedeemLunch = async (
    cardCode: string,
    useBonusProtein = false,
    note?: string,
  ) => {
    const movementNote = note || (useBonusProtein ? 'Bowl más proteína extra' : 'Bowl tradicional');
    let updatedClient: ClientPlan | null = null;
    setState((prev) => {
      const clients = prev.clients.map((c) => {
        if (c.cardCode.toUpperCase() !== cardCode.toUpperCase() || c.remainingLunches <= 0) {
          return c;
        }
        const nextSaldo = c.remainingLunches - 1;
        updatedClient = {
          ...c,
          remainingLunches: nextSaldo,
          bonusProteinAvailable: useBonusProtein ? false : c.bonusProteinAvailable,
          status: nextSaldo > 0 ? 'activo' : 'agotado',
          updatedAt: new Date().toISOString(),
        };
        return updatedClient;
      });

      if (!updatedClient) return prev;
      const tx = createTransaction(
        updatedClient,
        'consumo',
        -1,
        (updatedClient as ClientPlan).remainingLunches,
        movementNote,
      );

      return {
        ...prev,
        clients,
        transactions: [tx, ...prev.transactions],
      };
    });

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(state.settings.appsScriptUrl, 'redeemLunch', {
        cardCode,
        count: 1,
        useBonusProtein,
        note: movementNote,
      });
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
    showToast(`Descontado 1 almuerzo de ${cardCode}.`);
  };

  const handleRenewPlan = async (cardCode: string) => {
    const newCardCode = generateCardCode(state.clients);
    let renewedClient: ClientPlan | null = null;

    setState((prev) => {
      const source = prev.clients.find(
        (c) => c.cardCode.toUpperCase() === cardCode.toUpperCase(),
      );
      if (!source) return prev;

      const now = new Date().toISOString();
      const carriedSaldo = Math.max(0, source.remainingLunches);
      const nextRemaining = carriedSaldo + CATATUMBO_INFO.planLunchesCount;

      renewedClient = {
        id: `cli-${Date.now()}`,
        cardCode: newCardCode,
        name: source.name,
        phone: source.phone,
        address: source.address,
        totalLunches: nextRemaining,
        remainingLunches: nextRemaining,
        bonusProteinAvailable: true,
        status: 'activo',
        createdAt: now,
        updatedAt: now,
        notes: source.notes,
      };

      const archivedClients = prev.clients.map((c) => {
        if (c.cardCode.toUpperCase() !== cardCode.toUpperCase()) return c;
        return {
          ...c,
          remainingLunches: 0,
          status: 'agotado' as const,
          updatedAt: now,
          notes: `Renovada a nueva tarjeta ${newCardCode}`,
        };
      });

      const tx = createTransaction(
        renewedClient,
        'renovacion',
        nextRemaining,
        nextRemaining,
        'Renovación Plan +10 almuerzos ($179.900)',
      );

      return {
        ...prev,
        clients: [renewedClient, ...archivedClients],
        transactions: [tx, ...prev.transactions],
      };
    });

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(state.settings.appsScriptUrl, 'renewPlan', {
        cardCode,
        newCardCode,
        addCount: CATATUMBO_INFO.planLunchesCount,
      });
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
    showToast(`Nueva tarjeta ${newCardCode} asignada al titular (+10 almuerzos).`);
  };

  const handleToggleBonusProtein = async (cardCode: string) => {
    let targetClient: ClientPlan | null = null;
    setState((prev) => {
      const clients = prev.clients.map((c) => {
        if (c.cardCode.toUpperCase() !== cardCode.toUpperCase()) return c;
        targetClient = {
          ...c,
          bonusProteinAvailable: !c.bonusProteinAvailable,
          updatedAt: new Date().toISOString(),
        };
        return targetClient;
      });
      if (!targetClient) return prev;
      const tx = createTransaction(
        targetClient,
        'proteina_extra',
        0,
        (targetClient as ClientPlan).remainingLunches,
        (targetClient as ClientPlan).bonusProteinAvailable
          ? 'Proteína adicional sin costo habilitada'
          : 'Proteína adicional sin costo redimida',
      );
      return {
        ...prev,
        clients,
        transactions: [tx, ...prev.transactions],
      };
    });

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(state.settings.appsScriptUrl, 'toggleBonusProtein', {
        cardCode,
      });
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
  };

  const handlePublishDailyMenu = async (dailyMenu: DailyMenu, presets: MenuPresets) => {
    setState((prev) => ({
      ...prev,
      dailyMenu,
      presets,
    }));

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(state.settings.appsScriptUrl, 'saveDailyMenu', {
        dailyMenu,
        presets,
      });
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
    showToast('Menú diario publicado.');
  };

  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(state.settings.appsScriptUrl, 'updateOrderStatus', {
        orderId,
        status,
      });
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
  };

  const handleDeductOrderFromPlan = async (order: OrderReservation) => {
    if (!order.planCardCode || order.planDeducted) return;
    const usesBonus = order.items.some((it) => it.bowlSelection?.useBonusProtein);
    const planCount = Math.max(
      1,
      order.items
        .filter((it) => it.isCoveredByPlan)
        .reduce((sum, it) => sum + it.quantity, 0),
    );
    let updatedClient: ClientPlan | null = null;
    setState((prev) => {
      const clients = prev.clients.map((c) => {
        if (
          c.cardCode.toUpperCase() !== order.planCardCode!.toUpperCase() ||
          c.remainingLunches < planCount
        ) {
          return c;
        }
        const nextSaldo = c.remainingLunches - planCount;
        updatedClient = {
          ...c,
          remainingLunches: nextSaldo,
          bonusProteinAvailable: usesBonus ? false : c.bonusProteinAvailable,
          status: nextSaldo > 0 ? 'activo' : 'agotado',
          updatedAt: new Date().toISOString(),
        };
        return updatedClient;
      });
      if (!updatedClient) return prev;
      const tx = createTransaction(
        updatedClient,
        'consumo',
        -planCount,
        (updatedClient as ClientPlan).remainingLunches,
        `${planCount}x almuerzo(s)${usesBonus ? ' + proteína extra gratis' : ''}`,
        order.id,
      );
      return {
        ...prev,
        clients,
        transactions: [tx, ...prev.transactions],
        orders: prev.orders.map((o) => (o.id === order.id ? { ...o, planDeducted: true } : o)),
      };
    });

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(
        state.settings.appsScriptUrl,
        'deductOrderFromPlan',
        {
          orderId: order.id,
          cardCode: order.planCardCode,
          count: planCount,
          useBonusProtein: usesBonus,
        },
      );
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
    showToast(`Descontado(s) ${planCount} almuerzo(s) de ${order.planCardCode}.`);
  };

  const handleAddExpense = async (expenseData: Omit<ExpenseRecord, 'id' | 'createdAt'>) => {
    const newExpense: ExpenseRecord = {
      ...expenseData,
      id: `exp-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      expenses: [newExpense, ...prev.expenses],
    }));

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(state.settings.appsScriptUrl, 'saveExpense', newExpense);
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
    showToast('Movimiento registrado en Gastos y Facturas.');
  };

  const handleToggleExpenseStatus = async (expenseId: string) => {
    let nextStatus: 'pendiente' | 'pagado' = 'pagado';
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.map((exp) => {
        if (exp.id !== expenseId) return exp;
        nextStatus = exp.status === 'pagado' ? 'pendiente' : 'pagado';
        return { ...exp, status: nextStatus };
      }),
    }));

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(state.settings.appsScriptUrl, 'toggleExpenseStatus', {
        expenseId,
        status: nextStatus,
      });
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
  };

  const handleDeleteExpense = async (expenseId: string) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((exp) => exp.id !== expenseId),
    }));

    if (state.settings.appsScriptUrl.trim()) {
      const res = await callAppsScriptPost(state.settings.appsScriptUrl, 'deleteExpense', {
        expenseId,
      });
      if (res.ok && res.data && typeof res.data === 'object') {
        setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      }
    }
    showToast('Registro eliminado.');
  };

  const handleSavePaymentSettings = async (paymentSettings: {
    bbvaKey: string;
    nequiNumber: string;
    showBbvaToClient: boolean;
    showNequiToClient: boolean;
  }) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...paymentSettings,
      },
    }));

    if (state.settings.appsScriptUrl.trim()) {
      await callAppsScriptPost(state.settings.appsScriptUrl, 'updateConfig', paymentSettings);
    }
    showToast('Métodos de pago actualizados para el cliente.');
  };

  const handleSaveVisualMenu = async (
    visualMenuSlots: VisualMenuSlot[],
    hideDefaultMenuCards: boolean,
  ) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        visualMenuSlots,
        hideDefaultMenuCards,
      },
    }));

    if (state.settings.appsScriptUrl.trim()) {
      await callAppsScriptPost(state.settings.appsScriptUrl, 'updateConfig', {
        visualMenuSlots,
        hideDefaultMenuCards,
      });
    }
    showToast('Menú Visual HD actualizado.');
  };

  const handleToggleStoreOpen = async (open: boolean) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        storeOpen: open,
      },
    }));

    if (state.settings.appsScriptUrl.trim()) {
      await callAppsScriptPost(state.settings.appsScriptUrl, 'updateConfig', {
        storeOpen: open,
      });
    }
    showToast(open ? 'Estado actualizado: Local abierto.' : 'Estado actualizado: Local cerrado.');
  };

  const handleSaveSettings = async (appsScriptUrl: string, adminPin: string) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        appsScriptUrl,
        adminPin,
      },
    }));

    if (appsScriptUrl.trim()) {
      await callAppsScriptPost(appsScriptUrl, 'updateConfig', {
        adminPin,
        storeOpen: state.settings.storeOpen,
        bbvaKey: state.settings.bbvaKey,
        nequiNumber: state.settings.nequiNumber,
        showBbvaToClient: state.settings.showBbvaToClient,
        showNequiToClient: state.settings.showNequiToClient,
      });
    }
  };

  const handleSyncFromSheets = async (): Promise<{ ok: boolean; message: string }> => {
    const url = state.settings.appsScriptUrl.trim();
    if (!url) {
      return { ok: false, message: 'No hay URL de Apps Script configurada.' };
    }
    const res = await callAppsScriptGet(url, 'bootstrap');
    if (res.ok && res.data && typeof res.data === 'object') {
      setState((prev) => mergeRemoteBootstrap(prev, res.data as Partial<PortalState>));
      return { ok: true, message: 'Sincronización exitosa con Google Sheets.' };
    }
    return { ok: false, message: res.error || 'No se pudo sincronizar con Google Sheets.' };
  };

  const activeQueueCount = state.orders.filter(
    (o) => isBogotaToday(o.createdAt) && o.status !== 'entregado' && o.status !== 'cancelado',
  ).length;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1D1815]">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        queueCount={activeQueueCount}
        onOpenCart={() => handleOpenDelivery(false)}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#181513] text-white px-4 py-3 rounded-xl border border-white/15 shadow-lg text-xs sm:text-sm font-medium">
          {toast}
        </div>
      )}

      <main className="flex-1">
        {activeSection === 'menu-hoy' && (
          <DailyMenuHero
            dailyMenu={state.dailyMenu}
            storeOpen={state.settings.storeOpen}
            onOrderDelivery={(withPlan) => handleOpenDelivery(Boolean(withPlan))}
            onGoToPlanLookup={() => handleNavigate('plan')}
            onGoToRegularMenu={() => handleNavigate('menu')}
          />
        )}

        {activeSection === 'menu' && (
          <RegularMenuTab
            visualMenuSlots={state.settings.visualMenuSlots}
            hideDefaultMenuCards={state.settings.hideDefaultMenuCards}
          />
        )}

        {activeSection === 'plan' && (
          <PlanLookupSection
            clients={state.clients}
            transactions={state.transactions}
            appsScriptUrl={state.settings.appsScriptUrl}
            onUsePlanForOrder={(client) => {
              setActivePlanForOrder(client);
              handleOpenDelivery(true);
            }}
          />
        )}

        {activeSection === 'cola' && (
          <OrderQueueSection
            orders={state.orders}
            appsScriptUrl={state.settings.appsScriptUrl}
            onRefresh={handleSyncFromSheets}
            onOpenDelivery={() => handleOpenDelivery(false)}
          />
        )}

        {activeSection === 'admin' && (
          <AdminConsole
            clients={state.clients}
            transactions={state.transactions}
            dailyMenu={state.dailyMenu}
            presets={state.presets}
            orders={state.orders}
            expenses={state.expenses}
            appsScriptUrl={state.settings.appsScriptUrl}
            adminPin={state.settings.adminPin}
            storeOpen={state.settings.storeOpen}
            bbvaKey={state.settings.bbvaKey}
            nequiNumber={state.settings.nequiNumber}
            showBbvaToClient={state.settings.showBbvaToClient}
            showNequiToClient={state.settings.showNequiToClient}
            visualMenuSlots={state.settings.visualMenuSlots}
            hideDefaultMenuCards={state.settings.hideDefaultMenuCards}
            lastSyncAt={state.settings.lastSyncAt}
            onRegisterClient={handleRegisterClient}
            onRedeemLunch={handleRedeemLunch}
            onRenewPlan={handleRenewPlan}
            onToggleBonusProtein={handleToggleBonusProtein}
            onPublishDailyMenu={handlePublishDailyMenu}
            onSaveVisualMenu={handleSaveVisualMenu}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onDeductOrderFromPlan={handleDeductOrderFromPlan}
            onAddExpense={handleAddExpense}
            onToggleExpenseStatus={handleToggleExpenseStatus}
            onDeleteExpense={handleDeleteExpense}
            onSavePaymentSettings={handleSavePaymentSettings}
            onToggleStoreOpen={handleToggleStoreOpen}
            onSaveSettings={handleSaveSettings}
            onSyncFromSheets={handleSyncFromSheets}
            onBackToPortal={() => handleNavigate('menu-hoy')}
          />
        )}
      </main>

      <OrderDrawer
        open={cartOpen}
        initialWithPlan={drawerWithPlan}
        onClose={() => setCartOpen(false)}
        dailyMenu={state.dailyMenu}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        activePlan={activePlanForOrder}
        clients={state.clients}
        orders={state.orders}
        appsScriptUrl={state.settings.appsScriptUrl}
        bbvaKey={state.settings.bbvaKey}
        nequiNumber={state.settings.nequiNumber}
        showBbvaToClient={state.settings.showBbvaToClient}
        showNequiToClient={state.settings.showNequiToClient}
        onSubmitOrder={handleSubmitOrder}
        onViewOrderQueue={() => handleNavigate('cola')}
      />

      <footer className="bg-[#181513] text-stone-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <CatatumboWordmark className="h-6 w-auto text-white" />
            <p className="text-xs text-stone-400">
              {CATATUMBO_INFO.tagline} · {CATATUMBO_INFO.subtagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-2 text-xs">
            <div>
              <span className="text-stone-400 block">Dirección (Google Maps)</span>
              <a
                href={CATATUMBO_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white font-medium hover:text-[#EB6B1D] underline underline-offset-2"
              >
                {CATATUMBO_INFO.address}
              </a>
            </div>
            <div>
              <span className="text-stone-400 block">Domicilios y Planes</span>
              <span className="text-white font-mono-tabular font-medium">
                {CATATUMBO_INFO.phoneDisplay}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block">Estado</span>
              <span className="text-white font-medium">
                {state.settings.storeOpen ? 'Local abierto' : 'Local cerrado'}
              </span>
            </div>
            <div>
              <span className="text-stone-400 block">Instagram</span>
              <span className="text-white font-medium">@{CATATUMBO_INFO.instagram}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
