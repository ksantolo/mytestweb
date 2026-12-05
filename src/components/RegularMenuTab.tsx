import { Flame, Instagram, MapPin, Phone, Salad, Soup, Utensils } from 'lucide-react';
import { CATATUMBO_INFO, DEFAULT_VISUAL_MENU_SLOTS } from '../data/catatumboCatalog';
import type { VisualMenuSlot } from '../types/catatumbo';
import { CatatumboHeroEmblem } from './CatatumboArtwork';

interface PdfRowProps {
  name: string;
  price: string;
  description?: string;
  darkText?: boolean;
  accentPrice?: string;
}

function PdfMenuRow({
  name,
  price,
  description,
  darkText = false,
  accentPrice = '#64101B',
}: PdfRowProps) {
  return (
    <div className="space-y-0.5">
      <div className="flex items-baseline gap-2">
        <span
          className={`font-bold text-base sm:text-lg shrink-0 ${
            darkText ? 'text-[#231812]' : 'text-[#2B1B14]'
          }`}
        >
          {name}
        </span>
        <span
          aria-hidden="true"
          className="flex-1 border-b-2 border-dotted border-current opacity-35 translate-y-[-3px]"
        />
        <span
          style={{ color: accentPrice }}
          className="font-mono-tabular font-extrabold text-lg sm:text-xl shrink-0"
        >
          {price}
        </span>
      </div>
      {description && (
        <p
          className={`text-xs sm:text-sm leading-snug ${
            darkText ? 'text-[#2D180C]/90' : 'text-[#5A4D44]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

function HdSlotImage({ slot }: { slot: VisualMenuSlot }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-[#E2D5C5] bg-white">
      <img
        src={slot.imageUrl}
        alt={slot.title || 'Menú Catatumbo HD'}
        className="w-full h-auto block object-contain"
      />
    </div>
  );
}

interface RegularMenuTabProps {
  visualMenuSlots?: VisualMenuSlot[];
  hideDefaultMenuCards?: boolean;
}

export function RegularMenuTab({
  visualMenuSlots = DEFAULT_VISUAL_MENU_SLOTS,
  hideDefaultMenuCards = false,
}: RegularMenuTabProps) {
  const slotsMap = new Map(visualMenuSlots.map((s) => [s.id, s]));
  const getSlot = (id: string): VisualMenuSlot | undefined => slotsMap.get(id);

  const defaultIds = new Set([
    'slot-portada',
    'slot-desayunos',
    'slot-favoritos',
    'slot-bowls',
    'slot-extras',
    'slot-cierre',
  ]);
  const extraSlots = visualMenuSlots.filter(
    (s) => !defaultIds.has(s.id) && s.enabled !== false && Boolean(s.imageUrl.trim()),
  );

  const portadaSlot = getSlot('slot-portada');
  const desayunosSlot = getSlot('slot-desayunos');
  const favoritosSlot = getSlot('slot-favoritos');
  const bowlsSlot = getSlot('slot-bowls');
  const extrasSlot = getSlot('slot-extras');
  const cierreSlot = getSlot('slot-cierre');

  const anyHdUploaded = visualMenuSlots.some((s) => s.enabled !== false && Boolean(s.imageUrl.trim()));

  const renderPortada = () => {
    if (portadaSlot?.enabled === false) return null;
    if (portadaSlot?.imageUrl.trim()) return <HdSlotImage slot={portadaSlot} />;
    if (hideDefaultMenuCards) return null;
    return (
      <div className="rounded-2xl overflow-hidden bg-[#181513] text-white border border-black/20">
        <div className="px-6 sm:px-10 pt-10 pb-8 text-center space-y-4">
          <CatatumboHeroEmblem className="w-48 sm:w-56 h-auto text-white mx-auto" />
          <h1 className="font-sans text-5xl sm:text-6xl font-black tracking-tight text-[#EB6B1D] leading-none">
            MENÚ
          </h1>
          <div className="inline-block bg-[#D4B093] text-[#181513] px-6 py-1.5 rounded-sm font-medium italic text-sm sm:text-base">
            {CATATUMBO_INFO.tagline}
          </div>
          <p className="text-xs text-stone-300 max-w-md mx-auto pt-1">
            Carta visual oficial de Catatumbo · Abiertos desde las {CATATUMBO_INFO.openHourText}
          </p>
        </div>

        <div className="bg-[#D4B093] text-[#181513] px-6 py-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold">
          <span className="inline-flex items-center gap-1.5">
            <Instagram className="w-4 h-4 text-[#64101B]" />
            <span>{CATATUMBO_INFO.instagram}</span>
          </span>
          <span className="text-[#64101B]/40 hidden sm:inline">|</span>
          <span className="inline-flex items-center gap-1.5 font-mono-tabular">
            <Phone className="w-4 h-4 text-[#64101B]" />
            <span>{CATATUMBO_INFO.secondaryPhone}</span>
          </span>
          <span className="text-[#64101B]/40 hidden sm:inline">|</span>
          <a
            href={CATATUMBO_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#64101B] underline underline-offset-2"
          >
            <MapPin className="w-4 h-4 text-[#64101B]" />
            <span>{CATATUMBO_INFO.address}</span>
          </a>
        </div>
      </div>
    );
  };

  const renderDesayunosCard = () => (
    <article className="rounded-2xl bg-[#EB6B1D] p-6 sm:p-8 flex flex-col justify-between space-y-6">
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white italic leading-tight">
            Desayunos que enamoran
          </h2>
          <p className="text-xs font-semibold text-[#3C1B09]">
            Preparados al momento · 8:00 a.m. – 11:00 a.m.
          </p>
        </div>

        <div className="space-y-4">
          <PdfMenuRow
            name="Arepa rellena (1 sabor)"
            price="$ 9.900"
            description="Clásica, doradita y rellena con tu sabor favorito."
            darkText
            accentPrice="#3D1908"
          />
          <PdfMenuRow
            name="Arepa mixta (2 sabores)"
            price="$ 14.900"
            description="Perfecta para los indecisos. ¡Dos sabores en una sola mordida!"
            darkText
            accentPrice="#3D1908"
          />
          <PdfMenuRow
            name="Huevos al gusto con arepitas"
            price="$ 10.900"
            description="Tradicional y fresco."
            darkText
            accentPrice="#3D1908"
          />
          <PdfMenuRow
            name="Arepa de choclo"
            price="$ 9.900"
            description="Dorada, crujiente, con mucho queso derretido y suero costeño cremoso."
            darkText
            accentPrice="#3D1908"
          />
        </div>
      </div>

      <div className="pt-3 border-t border-black/15 text-xs font-medium text-[#2D180C]">
        Luego de las 11:00 a.m. no ofrecemos desayunos con huevos; las arepas de sabores quedan
        bajo aprobación.
      </div>
    </article>
  );

  const renderFavoritosCard = () => (
    <article className="rounded-2xl bg-white border border-[#E2D5C5] p-6 sm:p-8 flex flex-col justify-between space-y-6">
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#EB6B1D] italic leading-tight">
            Nuestros Favoritos
          </h2>
          <p className="text-xs font-semibold text-[#64101B]">
            Desayunos especiales de la casa (8:00 a.m. – 11:00 a.m.)
          </p>
        </div>

        <div className="space-y-5">
          <PdfMenuRow
            name="Huevos napolitanos"
            price="$ 12.900"
            description="Huevos suaves en salsa napolitana, con perejil fresco y un toque de oliva. Acompañados de pan crujiente."
            accentPrice="#64101B"
          />
          <PdfMenuRow
            name="Huevos poché libaneses"
            price="$ 14.900"
            description="Huevos poché sobre pan pita con especias, tocineta, pimentón y perejil fresco. Cubiertos con nuestra salsa cremosa especial… ¡una delicia única!"
            accentPrice="#64101B"
          />
          <PdfMenuRow
            name="Desayuno típico"
            price="$ 16.900"
            description="Dos arepitas, huevo frito, fríjoles, queso rallado, aguacate y proteína a elección. ¡Un clásico para comenzar el día con energía!"
            accentPrice="#64101B"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-[#F2EAE0]">
        <div className="w-12 h-12 rounded-xl bg-[#181513] text-[#EB6B1D] flex items-center justify-center shrink-0">
          <Utensils className="w-5 h-5" />
        </div>
        <div className="text-xs text-[#5A4D44]">
          <strong className="text-[#181513] block">{CATATUMBO_INFO.subtagline}</strong>
          <span>Arepas, bowls y café recién hechos en {CATATUMBO_INFO.address}.</span>
        </div>
      </div>
    </article>
  );

  const renderDesayunosYFavoritos = () => {
    const showDesayunosImg = desayunosSlot?.enabled !== false && Boolean(desayunosSlot?.imageUrl.trim());
    const showFavoritosImg = favoritosSlot?.enabled !== false && Boolean(favoritosSlot?.imageUrl.trim());
    const showDesayunosCard = desayunosSlot?.enabled !== false && !showDesayunosImg && !hideDefaultMenuCards;
    const showFavoritosCard = favoritosSlot?.enabled !== false && !showFavoritosImg && !hideDefaultMenuCards;

    const showBothCards = showDesayunosCard && showFavoritosCard;
    if (showBothCards) {
      return (
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {renderDesayunosCard()}
          {renderFavoritosCard()}
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {showDesayunosImg && desayunosSlot && <HdSlotImage slot={desayunosSlot} />}
        {showDesayunosCard && renderDesayunosCard()}
        {showFavoritosImg && favoritosSlot && <HdSlotImage slot={favoritosSlot} />}
        {showFavoritosCard && renderFavoritosCard()}
      </div>
    );
  };

  const renderBowls = () => {
    if (bowlsSlot?.enabled === false) return null;
    if (bowlsSlot?.imageUrl.trim()) return <HdSlotImage slot={bowlsSlot} />;
    if (hideDefaultMenuCards) return null;
    return (
      <article className="rounded-2xl overflow-hidden bg-gradient-to-b from-[#231B16] via-[#5F3418] to-[#C86419] text-white p-6 sm:p-10 space-y-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left space-y-3">
            <div className="font-display text-3xl sm:text-4xl font-bold italic">
              Bowl Tradicional
            </div>
            <div className="inline-block bg-[#EB6B1D] text-white font-mono-tabular font-extrabold text-2xl sm:text-3xl px-5 py-1.5 rounded-xl">
              $ 19.900
            </div>
            <div className="text-sm text-stone-100 leading-relaxed pt-1">
              <strong className="block text-white">Arma tu bowl a tu gusto:</strong>
              elige 1 base, 1 proteína, 2 acompañamientos y ensalada.{' '}
              <em className="text-[#FAD4B8]">Incluye sopa o crema del día y jugo natural.</em>
            </div>
          </div>

          <div className="bg-black/25 border border-white/15 rounded-2xl p-5 flex items-center justify-around gap-2 text-center">
            <div className="space-y-1">
              <Utensils className="w-7 h-7 mx-auto text-[#EB6B1D]" />
              <div className="text-[11px] font-semibold">1 Base</div>
            </div>
            <span className="text-xl font-bold text-[#EB6B1D]">+</span>
            <div className="space-y-1">
              <Flame className="w-7 h-7 mx-auto text-[#EB6B1D]" />
              <div className="text-[11px] font-semibold">1 Proteína</div>
            </div>
            <span className="text-xl font-bold text-[#EB6B1D]">+</span>
            <div className="space-y-1">
              <Salad className="w-7 h-7 mx-auto text-[#EB6B1D]" />
              <div className="text-[11px] font-semibold">2 Acomp. + Ensalada</div>
            </div>
            <span className="text-xl font-bold text-[#EB6B1D]">=</span>
            <div className="space-y-1">
              <Soup className="w-7 h-7 mx-auto text-white" />
              <div className="text-[11px] font-semibold">Bowl + Sopa + Jugo</div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-display text-3xl sm:text-4xl font-bold italic text-[#181513]">
              Bowl Premium
            </div>
            <p className="text-sm sm:text-base text-white/95">
              La versión más completa, con <strong className="underline">dos proteínas</strong> en
              lugar de una.
            </p>
          </div>
          <div className="inline-block bg-[#64101B] text-white font-mono-tabular font-extrabold text-2xl sm:text-3xl px-6 py-2 rounded-xl w-fit shrink-0">
            $ 25.900
          </div>
        </div>
      </article>
    );
  };

  const renderExtras = () => {
    if (extrasSlot?.enabled === false) return null;
    if (extrasSlot?.imageUrl.trim()) return <HdSlotImage slot={extrasSlot} />;
    if (hideDefaultMenuCards) return null;
    return (
      <article className="rounded-2xl bg-gradient-to-br from-[#F5ECE2] to-[#DEC2A8] border border-[#DFC7B0] p-6 sm:p-10">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#EB6B1D]">Extras</h2>
            <div className="space-y-3.5">
              <PdfMenuRow name="Sopa o Crema" price="$ 6.000" accentPrice="#64101B" />
              <PdfMenuRow name="Ensalada al gusto" price="$ 5.000" accentPrice="#64101B" />
              <PdfMenuRow name="Acompañamientos" price="$ 3.000" accentPrice="#64101B" />
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#EB6B1D]">Bebidas</h2>
            <div className="space-y-3">
              <PdfMenuRow name="Batido natural" price="$ 6.900" accentPrice="#64101B" />
              <PdfMenuRow name="Milo caliente o frío" price="$ 6.000" accentPrice="#64101B" />
              <PdfMenuRow name="Capuccino o americano" price="$ 5.000" accentPrice="#64101B" />
              <PdfMenuRow name="Coca-Cola" price="$ 3.000" accentPrice="#64101B" />
              <PdfMenuRow name="Ginger" price="$ 4.000" accentPrice="#64101B" />
              <PdfMenuRow name="Agua (sin o con gas)" price="$ 3.000" accentPrice="#64101B" />
              <PdfMenuRow name="Agua saborizada" price="$ 3.000" accentPrice="#64101B" />
              <PdfMenuRow name="Jugo del día" price="$ 3.000" accentPrice="#64101B" />
            </div>
          </div>
        </div>
      </article>
    );
  };

  const renderCierre = () => {
    if (cierreSlot?.enabled === false) return null;
    if (cierreSlot?.imageUrl.trim()) return <HdSlotImage slot={cierreSlot} />;
    if (hideDefaultMenuCards) return null;
    return (
      <div className="rounded-2xl bg-[#181513] text-white px-6 py-8 text-center space-y-3">
        <CatatumboHeroEmblem className="w-40 h-auto text-white mx-auto" />
        <p className="font-display text-lg sm:text-xl font-semibold text-white">
          El balance perfecto, en las combinaciones de sabores.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs text-stone-300 font-mono-tabular">
          <span>@{CATATUMBO_INFO.instagram}</span>
          <span>{CATATUMBO_INFO.secondaryPhone}</span>
          <span>Domicilios: {CATATUMBO_INFO.phoneDisplay}</span>
          <span>{CATATUMBO_INFO.address}</span>
        </div>
      </div>
    );
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      {hideDefaultMenuCards && !anyHdUploaded && (
        <div className="rounded-2xl border border-dashed border-[#D8C9B8] bg-white p-10 text-center space-y-2">
          <h2 className="font-display text-2xl font-bold text-[#1D1815]">
            Espacios listos para tus imágenes HD
          </h2>
          <p className="text-sm text-[#66584E]">
            Ingresa al panel Admin → Menú Visual (HD) para subir tus páginas del menú en alta
            calidad.
          </p>
        </div>
      )}

      {renderPortada()}
      {renderDesayunosYFavoritos()}
      {renderBowls()}
      {renderExtras()}
      {renderCierre()}

      {extraSlots.map((slot) => (
        <HdSlotImage key={slot.id} slot={slot} />
      ))}
    </section>
  );
}
