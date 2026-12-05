import { ArrowRight, Clock, MapPin, Phone, ShoppingBag, Utensils } from 'lucide-react';
import { CATATUMBO_INFO, formatCOP } from '../data/catatumboCatalog';
import { getBogotaScheduleInfo } from '../services/portalStore';
import type { DailyMenu } from '../types/catatumbo';
import { CatatumboHeroEmblem } from './CatatumboArtwork';

interface DailyMenuHeroProps {
  dailyMenu: DailyMenu;
  storeOpen: boolean;
  onOrderDelivery: (withPlan?: boolean) => void;
  onGoToPlanLookup: () => void;
  onGoToRegularMenu: () => void;
}

export function DailyMenuHero({
  dailyMenu,
  storeOpen,
  onOrderDelivery,
  onGoToPlanLookup,
  onGoToRegularMenu,
}: DailyMenuHeroProps) {
  const schedule = getBogotaScheduleInfo();

  const sections: { label: string; items: string[] }[] = [
    { label: '🍚 Base (escoge 1)', items: dailyMenu.bases },
    { label: '🍗 Proteína', items: dailyMenu.proteins },
    { label: '🥘 Acompañamientos', items: dailyMenu.sides },
    { label: '🥗 Arma tu ensalada con toppings', items: dailyMenu.salads },
    { label: '🥣 Sopa o Crema del día', items: dailyMenu.soupOrCream },
    { label: '🥤 Jugo del día', items: dailyMenu.juices },
  ];

  return (
    <section className="bg-[#181513] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Clean unboxed metadata lead-in */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-stone-300 mb-6">
          <span
            className={`inline-flex items-center gap-1.5 font-semibold ${
              storeOpen ? 'text-[#EB6B1D]' : 'text-rose-300'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {storeOpen ? 'Local abierto' : 'Local cerrado'}
          </span>
          <span aria-hidden="true">·</span>
          <span>{schedule.dayLabel}</span>
          <span aria-hidden="true">·</span>
          <a
            href={CATATUMBO_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#EB6B1D] underline underline-offset-2 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-[#EB6B1D]" />
            <span>{CATATUMBO_INFO.address}</span>
          </a>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">Tel. {CATATUMBO_INFO.phoneDisplay}</span>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Pure Vector Catatumbo Portada + Combinación de Almuerzo */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              {/* Vector CATATUMBO Emblem without circular background */}
              <div className="pt-1">
                <CatatumboHeroEmblem className="w-60 sm:w-72 h-auto text-white" />
              </div>

              <p className="text-stone-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                Arma tu{' '}
                <strong className="text-white">
                  Bowl Tradicional por {formatCOP(CATATUMBO_INFO.bowlStandardPrice)}
                </strong>{' '}
                con las combinaciones frescas del día, o utiliza tu Plan de 10 Almuerzos con{' '}
                <strong className="text-white">3 acompañamientos y domicilio gratis</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs font-medium pt-1">
                <button
                  type="button"
                  onClick={onGoToRegularMenu}
                  className="text-[#EB6B1D] hover:underline inline-flex items-center gap-1"
                >
                  <span>Ver carta completa en Menú</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <span className="text-stone-500" aria-hidden="true">
                  ·
                </span>
                <button
                  type="button"
                  onClick={onGoToPlanLookup}
                  className="text-stone-300 hover:text-white hover:underline"
                >
                  Consultar saldo de mi Plan
                </button>
              </div>
            </div>

            {/* Combinación de Almuerzo + Fecha de hoy + Botón directo Pedir Domicilio */}
            <div className="bg-[#231E1B] border border-white/10 rounded-xl p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[#EB6B1D]" />
                  <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Combinación de Almuerzo · {dailyMenu.dateISO}
                  </h1>
                </div>
                <span className="text-xs text-stone-300 font-mono-tabular">
                  {dailyMenu.publishedAt ? `Publicado ${dailyMenu.publishedAt}` : 'Menú del día'}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
                {sections.map((sec) => (
                  <div key={sec.label} className="space-y-1">
                    <div className="text-xs font-semibold text-[#EB6B1D] uppercase tracking-wider">
                      {sec.label}
                    </div>
                    <p className="text-sm text-stone-200 leading-relaxed">
                      {sec.items.length > 0 ? sec.items.join(' · ') : 'No disponible hoy'}
                    </p>
                  </div>
                ))}
              </div>

              {dailyMenu.notes && (
                <p className="pt-3 border-t border-white/10 text-xs text-stone-300">
                  {dailyMenu.notes}
                </p>
              )}

              {/* Direct Pedir Domicilio CTA inside Combinación de Almuerzo */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-stone-300">
                  Bowl Tradicional{' '}
                  <strong className="text-white font-mono-tabular">{formatCOP(19900)}</strong> · Con
                  Plan <strong className="text-white">3 acompañamientos</strong>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOrderDelivery(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#64101B] hover:bg-[#7d1523] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <span>Pedir con mi Plan</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOrderDelivery(false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Pedir Domicilio</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Plan de 10 Almuerzos Flyer Showcase */}
          <div className="lg:col-span-5 flex flex-col bg-[#231E1B] border border-white/10 rounded-xl overflow-hidden">
            <div className="relative flex-1 min-h-[260px] bg-[#F4EFE6]">
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/image_c18441e2.png`}
                alt="Plan de 10 Almuerzos Catatumbo por $179.900 con domicilio gratis y 3 acompañamientos"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="p-5 bg-[#64101B] text-white space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="text-xs text-rose-200 font-medium">Tiquetera Catatumbo</div>
                  <h2 className="font-display text-xl font-bold">Plan de 10 Almuerzos</h2>
                </div>
                <div className="text-right">
                  <div className="font-mono-tabular text-xl font-bold">
                    {formatCOP(CATATUMBO_INFO.planPrice)}
                  </div>
                  <div className="text-xs text-rose-200 font-mono-tabular">
                    {formatCOP(CATATUMBO_INFO.planPricePerLunch)} / almuerzo
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-rose-100 pt-2 border-t border-white/15">
                <a
                  href={CATATUMBO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white underline underline-offset-2"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {CATATUMBO_INFO.address}
                </a>
                <span className="inline-flex items-center gap-1.5 font-mono-tabular">
                  <Phone className="w-3.5 h-3.5" />
                  {CATATUMBO_INFO.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
