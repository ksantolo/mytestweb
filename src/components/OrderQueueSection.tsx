import { Clock, RefreshCw, Search, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { CATATUMBO_INFO, formatCOP, getBogotaDateISO } from '../data/catatumboCatalog';
import { ORDER_STATUS_LABELS, isBogotaToday, normalizeQuery } from '../services/portalStore';
import type { OrderReservation, OrderStatus } from '../types/catatumbo';

interface OrderQueueSectionProps {
  orders: OrderReservation[];
  appsScriptUrl: string;
  onRefresh: () => Promise<{ ok: boolean; message: string }>;
  onOpenDelivery: () => void;
}

const STATUS_BADGE_STYLES: Record<OrderStatus, string> = {
  pendiente: 'bg-[#FFF3EA] text-[#9A3E08] border-[#F3C8A8]',
  preparando: 'bg-[#FCEEEF] text-[#64101B] border-[#E6B8BE]',
  en_camino: 'bg-[#181513] text-white border-[#181513]',
  entregado: 'bg-[#EEF6F0] text-[#2D6A4F] border-[#B7DBC2]',
  cancelado: 'bg-[#F2EAE0] text-[#66584E] border-[#D8C9B8]',
};

export function OrderQueueSection({
  orders,
  appsScriptUrl,
  onRefresh,
  onOpenDelivery,
}: OrderQueueSectionProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'activos' | 'todos'>('activos');
  const [syncing, setSyncing] = useState(false);

  const qNorm = normalizeQuery(query);
  const todayISO = getBogotaDateISO();

  // Only today's orders (Bogotá time) are visible in Pedidos en Cola
  const todaysOrders = orders.filter((order) => isBogotaToday(order.createdAt));

  const orderedWithIndex = todaysOrders.map((order, idx) => ({
    order,
    orderNumber: todaysOrders.length - idx,
  }));

  const visibleOrders = orderedWithIndex.filter(({ order, orderNumber }) => {
    if (filter === 'activos' && (order.status === 'entregado' || order.status === 'cancelado')) {
      return false;
    }
    if (!qNorm) return true;
    const matchCode = normalizeQuery(order.orderCode).includes(qNorm);
    const matchOrderNum = `#${orderNumber}`.includes(qNorm) || String(orderNumber) === qNorm;
    const matchPlan = order.planCardCode ? normalizeQuery(order.planCardCode).includes(qNorm) : false;
    return matchCode || matchOrderNum || matchPlan;
  });

  const handleRefresh = async () => {
    setSyncing(true);
    await onRefresh();
    setSyncing(false);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2D5C5]">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#64101B] uppercase tracking-wider">
            Cola de Domicilios de Hoy · {todayISO}
          </div>
          <h1 className="font-display text-3xl font-bold text-[#1D1815]">
            Pedidos en Cola
          </h1>
          <p className="text-sm text-[#66584E] max-w-2xl">
            Solo se muestran los pedidos del día de hoy ordenados por turno y código de plan{' '}
            <span className="font-mono-tabular font-semibold text-[#181513]">CAT-XXXX-YYY</span>{' '}
            sin exponer nombres.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {appsScriptUrl.trim() && (
            <button
              type="button"
              onClick={() => void handleRefresh()}
              disabled={syncing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#D8C9B8] bg-white hover:bg-[#F2EAE0] text-xs font-semibold text-[#181513] disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
              <span>{syncing ? 'Actualizando...' : 'Actualizar lista'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenDelivery}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Pedir Domicilio</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#8C7B6E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca por orden (ej. #1, PED-2401) o plan CAT-1235-TRE"
            className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-[#D8C9B8] bg-white text-sm text-[#1D1815] placeholder:text-[#9A8B7E] focus:outline-none focus:border-[#64101B]"
          />
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg w-fit">
          <button
            type="button"
            onClick={() => setFilter('activos')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              filter === 'activos' ? 'bg-[#181513] text-white' : 'text-[#66584E] hover:text-[#181513]'
            }`}
          >
            En cola (
            {todaysOrders.filter((o) => o.status !== 'entregado' && o.status !== 'cancelado').length}
            )
          </button>
          <button
            type="button"
            onClick={() => setFilter('todos')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
              filter === 'todos' ? 'bg-[#181513] text-white' : 'text-[#66584E] hover:text-[#181513]'
            }`}
          >
            Hoy ({todaysOrders.length})
          </button>
        </div>
      </div>

      {/* Orders List */}
      {visibleOrders.length === 0 ? (
        <div className="bg-white border border-[#E2D5C5] rounded-2xl p-10 text-center space-y-3">
          <Clock className="w-8 h-8 text-[#EB6B1D] mx-auto" />
          <h2 className="font-display text-xl font-bold text-[#1D1815]">
            {query.trim()
              ? `No encontramos órdenes de hoy para "${query}"`
              : 'No hay pedidos en cola hoy'}
          </h2>
          <p className="text-sm text-[#66584E] max-w-md mx-auto">
            Cuando realices un pedido hoy, aparecerá aquí con su número de orden y estado de
            preparación.
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {visibleOrders.map(({ order, orderNumber }) => (
            <article
              key={order.id}
              className="bg-white border border-[#E2D5C5] rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="font-mono-tabular font-bold text-white bg-[#181513] px-2.5 py-0.5 rounded-md">
                    Orden #{orderNumber}
                  </span>
                  <span className="font-mono-tabular font-bold text-[#64101B]">
                    {order.orderCode}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${STATUS_BADGE_STYLES[order.status]}`}
                  >
                    {ORDER_STATUS_LABELS[order.status]}
                  </span>
                  <span className="text-[#66584E] font-mono-tabular">
                    Entrega: {order.deliveryTime}
                  </span>
                  {order.planCardCode && (
                    <span className="font-mono-tabular font-semibold text-[#64101B] bg-[#FCEEEF] border border-[#E6B8BE] px-2 py-0.5 rounded-md">
                      Plan {order.planCardCode}
                    </span>
                  )}
                </div>

                <div className="space-y-1 pt-0.5">
                  {order.items.map((item) => (
                    <div key={item.id} className="text-xs sm:text-sm text-[#4B3F37]">
                      <strong className="text-[#1D1815]">
                        {item.quantity}x {item.name}
                      </strong>
                      {item.details ? ` — ${item.details}` : ''}
                    </div>
                  ))}
                  {order.notes && (
                    <p className="text-xs text-[#66584E]">Nota de cocina: {order.notes}</p>
                  )}
                </div>
              </div>

              <div className="flex sm:flex-col items-end justify-between gap-2 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#F2EAE0]">
                <div className="text-right">
                  <div className="text-[11px] text-[#66584E] uppercase">Modalidad</div>
                  <div className="font-mono-tabular font-bold text-base text-[#64101B]">
                    {order.paymentMethod === 'plan_tiquetera'
                      ? 'Sin costo · Plan'
                      : `${formatCOP(order.totalCOP)} + envío`}
                  </div>
                </div>
                <div className="text-[11px] font-mono-tabular text-[#8C7B6E]">
                  {new Date(order.createdAt).toLocaleTimeString('es-CO', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="text-xs text-[#66584E] pt-2">
        ¿Dudas sobre tu domicilio? Escríbenos al{' '}
        <span className="font-mono-tabular font-semibold text-[#181513]">
          {CATATUMBO_INFO.phoneDisplay}
        </span>{' '}
        o visítanos en{' '}
        <a
          href={CATATUMBO_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#64101B] font-semibold underline underline-offset-2"
        >
          {CATATUMBO_INFO.address}
        </a>
        .
      </div>
    </section>
  );
}
