import { ArrowRight, Check, CreditCard, Gift, Search, Ticket } from 'lucide-react';
import { useState } from 'react';
import { CATATUMBO_INFO, formatCOP } from '../data/catatumboCatalog';
import { callAppsScriptGet, findClientsByQuery } from '../services/portalStore';
import type { ClientPlan, TicketTransaction } from '../types/catatumbo';

interface PlanLookupSectionProps {
  clients: ClientPlan[];
  transactions: TicketTransaction[];
  appsScriptUrl: string;
  onUsePlanForOrder: (client: ClientPlan) => void;
}

export function PlanLookupSection({
  clients,
  transactions,
  appsScriptUrl,
  onUsePlanForOrder,
}: PlanLookupSectionProps) {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ClientPlan[]>([]);
  const [remoteTxs, setRemoteTxs] = useState<TicketTransaction[] | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSearch = async (e?: React.FormEvent, overrideQuery?: string) => {
    if (e) e.preventDefault();
    const activeQ = (overrideQuery ?? query).trim();
    if (!activeQ) return;

    setSearched(true);
    setErrorMsg('');
    setRemoteTxs(null);

    if (appsScriptUrl.trim()) {
      setLoading(true);
      const res = await callAppsScriptGet(appsScriptUrl, 'lookupPlan', { query: activeQ });
      setLoading(false);
      if (res.ok && res.data && typeof res.data === 'object') {
        const payload = res.data as {
          ok?: boolean;
          clients?: ClientPlan[];
          transactions?: TicketTransaction[];
        };
        if (payload.ok && Array.isArray(payload.clients)) {
          setResults(payload.clients);
          setRemoteTxs(payload.transactions ?? []);
          return;
        }
      }
      setErrorMsg('No se pudo consultar en línea; mostrando resultados locales.');
    }

    setResults(findClientsByQuery(clients, activeQ));
  };

  const activeTxs = remoteTxs ?? transactions;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left: Search Box & Plan Benefits */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[#64101B] uppercase tracking-wider">
              Tiquetera Digital · Plan de 10 Almuerzos
            </div>
            <h2 className="font-display text-3xl font-bold text-[#1D1815] [text-wrap:balance]">
              Consulta tu saldo y movimientos
            </h2>
            <p className="text-sm text-[#66584E] leading-relaxed">
              Ingresa tu nombre, número de celular o el código único de tu tarjeta de plan para ver
              tus almuerzos disponibles y reservar tu próximo domicilio.
            </p>
          </div>

          <form
            onSubmit={(e) => handleSearch(e)}
            className="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4"
          >
            <label htmlFor="plan-lookup-input" className="block text-xs font-semibold text-[#5A2E1B]">
              Buscar por nombre, teléfono o código único
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8C7B6E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="plan-lookup-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ej. CAT-1235-TRE, Camila o 3104829130"
                  className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm text-[#1D1815] placeholder:text-[#9A8B7E] focus:outline-none focus:border-[#64101B]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2.5 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-sm font-semibold transition-colors whitespace-nowrap disabled:opacity-60"
              >
                {loading ? 'Buscando...' : 'Consultar'}
              </button>
            </div>

            {clients.length > 0 && !appsScriptUrl && (
              <div className="pt-2 border-t border-[#F2EAE0] flex flex-wrap items-center gap-2 text-xs text-[#66584E]">
                <span>Tarjetas de prueba:</span>
                {clients.slice(0, 3).map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setQuery(sample.cardCode);
                      void handleSearch(undefined, sample.cardCode);
                    }}
                    className="font-mono-tabular underline hover:text-[#64101B]"
                  >
                    {sample.cardCode}
                  </button>
                ))}
              </div>
            )}
          </form>

          {/* Plan Offer Summary */}
          <div className="bg-[#F2EAE0] border border-[#E2D5C5] rounded-xl p-5 space-y-3">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-lg font-bold text-[#64101B]">
                ¿Aún no tienes tu Plan?
              </h3>
              <span className="font-mono-tabular font-bold text-[#1D1815]">
                {formatCOP(CATATUMBO_INFO.planPrice)}
              </span>
            </div>
            <ul className="text-xs text-[#4B3F37] space-y-1.5">
              <li>• 10 almuerzos a tu elección ({formatCOP(CATATUMBO_INFO.planPricePerLunch)} por almuerzo)</li>
              <li>• Domicilio GRATIS en cada pedido en nuestra zona</li>
              <li>• 1 proteína adicional SIN costo (válido en un almuerzo)</li>
              <li>• 3 acompañamientos en lugar de 2 en cada almuerzo</li>
            </ul>
            <a
              href={`https://wa.me/${CATATUMBO_INFO.phoneRaw}?text=${encodeURIComponent(
                'Hola Catatumbo, quiero adquirir mi Plan de 10 Almuerzos ($179.900).',
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#64101B] hover:underline pt-1"
            >
              <span>Solicitar mi tiquetera por WhatsApp ({CATATUMBO_INFO.phoneDisplay})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Right: Digital Tiquetera Card Results */}
        <div className="lg:col-span-7 space-y-6">
          {errorMsg && (
            <div className="p-3 rounded-lg bg-[#FEF7E6] border border-[#EED29B] text-xs text-[#7C4706]">
              {errorMsg}
            </div>
          )}

          {!searched && (
            <div className="bg-white border border-[#E2D5C5] rounded-2xl p-8 text-center space-y-3">
              <Ticket className="w-10 h-10 text-[#64101B] mx-auto" />
              <h3 className="font-display text-xl font-bold text-[#1D1815]">
                Tu Tiquetera Catatumbo en tiempo real
              </h3>
              <p className="text-sm text-[#66584E] max-w-md mx-auto">
                Escribe tu código único (por ejemplo <span className="font-mono-tabular">CAT-1235-TRE</span>),
                tu teléfono o tu nombre para visualizar tus sellos restantes.
              </p>
            </div>
          )}

          {searched && !loading && results.length === 0 && (
            <div className="bg-white border border-[#E2D5C5] rounded-2xl p-8 text-center space-y-2">
              <h3 className="font-display text-xl font-bold text-[#1D1815]">
                No encontramos un plan con "{query}"
              </h3>
              <p className="text-sm text-[#66584E]">
                Verifica tu código único de tarjeta o número celular, o escríbenos al{' '}
                <span className="font-mono-tabular font-semibold">{CATATUMBO_INFO.phoneDisplay}</span>.
              </p>
            </div>
          )}

          {results.map((client) => {
            const consumedCount = Math.max(0, client.totalLunches - client.remainingLunches);
            const clientTxs = activeTxs.filter(
              (tx) => tx.cardCode.toUpperCase() === client.cardCode.toUpperCase(),
            );

            return (
              <div key={client.id} className="space-y-4">
                {/* Digital Card */}
                <div className="bg-[#64101B] text-white rounded-2xl p-6 sm:p-7 space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-rose-200 font-medium uppercase tracking-wider">
                        Tarjeta Oficial · Plan de Almuerzos
                      </div>
                      <h3 className="font-display text-2xl font-bold mt-1">{client.name}</h3>
                      <div className="text-xs text-rose-100 mt-0.5 font-mono-tabular">
                        Tel. {client.phone} · Estado:{' '}
                        <span className="capitalize font-semibold">{client.status}</span>
                      </div>
                    </div>

                    <div className="bg-white/15 border border-white/20 rounded-xl px-4 py-2 text-right">
                      <div className="text-[11px] text-rose-200 uppercase">Código único</div>
                      <div className="font-mono-tabular text-lg font-bold tracking-wide">
                        {client.cardCode}
                      </div>
                    </div>
                  </div>

                  {/* Balance Bar & 10-Stamp Visual Grid */}
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm text-rose-100">Saldo disponible</span>
                      <span className="font-mono-tabular text-2xl font-bold">
                        {client.remainingLunches} / {client.totalLunches} almuerzos
                      </span>
                    </div>

                    <div
                      className="grid grid-cols-5 sm:grid-cols-10 gap-2"
                      aria-label="Tiquetera de 10 almuerzos"
                    >
                      {Array.from({ length: client.totalLunches }).map((_, idx) => {
                        const isConsumed = idx < consumedCount;
                        return (
                          <div
                            key={idx}
                            className={`rounded-lg py-2 px-1 text-center border text-xs font-mono-tabular flex flex-col items-center justify-center gap-0.5 ${
                              isConsumed
                                ? 'bg-black/25 border-white/15 text-rose-200/70'
                                : 'bg-white text-[#64101B] border-white font-bold'
                            }`}
                          >
                            {isConsumed ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span className="text-[10px]">Usado</span>
                              </>
                            ) : (
                              <>
                                <span>#{idx + 1}</span>
                                <span className="text-[10px]">Libre</span>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bonus & Action */}
                  <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-rose-100">
                      <Gift className="w-4 h-4 text-[#EB6B1D] shrink-0" />
                      <span>
                        Proteína extra sin costo:{' '}
                        <strong className="text-white">
                          {client.bonusProteinAvailable ? 'Disponible' : 'Ya redimida'}
                        </strong>
                      </span>
                    </div>

                    {client.remainingLunches > 0 && (
                      <button
                        type="button"
                        onClick={() => onUsePlanForOrder(client)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Reservar almuerzo con mi plan</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Consumption History */}
                <div className="bg-white border border-[#E2D5C5] rounded-xl p-5">
                  <h4 className="text-sm font-bold text-[#1D1815] mb-3">
                    Historial de movimientos ({clientTxs.length})
                  </h4>
                  {clientTxs.length === 0 ? (
                    <p className="text-xs text-[#66584E]">
                      Aún no hay consumos registrados en esta tarjeta.
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="text-left text-[#66584E] border-b border-[#EFE6DA]">
                            <th className="py-2 pr-3 font-semibold">Fecha</th>
                            <th className="py-2 pr-3 font-semibold">Detalle</th>
                            <th className="py-2 pr-3 font-semibold text-right">Movimiento</th>
                            <th className="py-2 font-semibold text-right">Saldo</th>
                          </tr>
                        </thead>
                        <tbody>
                          {clientTxs.map((tx) => (
                            <tr key={tx.id} className="border-b border-[#FAF7F2] last:border-0">
                              <td className="py-2.5 pr-3 font-mono-tabular text-[#66584E] whitespace-nowrap">
                                {new Date(tx.timestamp).toLocaleDateString('es-CO', {
                                  month: 'short',
                                  day: 'numeric',
                                })}
                              </td>
                              <td className="py-2.5 pr-3 text-[#1D1815]">{tx.note}</td>
                              <td
                                className={`py-2.5 pr-3 text-right font-mono-tabular font-semibold ${
                                  tx.delta < 0 ? 'text-[#64101B]' : 'text-[#2D6A4F]'
                                }`}
                              >
                                {tx.delta > 0 ? `+${tx.delta}` : tx.delta}
                              </td>
                              <td className="py-2.5 text-right font-mono-tabular font-bold text-[#1D1815]">
                                {tx.balanceAfter}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
