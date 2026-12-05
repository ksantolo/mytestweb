import { ShoppingBag } from 'lucide-react';
import { CatatumboWordmark } from './CatatumboArtwork';

export type MainSection = 'menu-hoy' | 'menu' | 'plan' | 'cola' | 'admin';

interface NavbarProps {
  activeSection: MainSection;
  onNavigate: (section: MainSection) => void;
  cartCount: number;
  queueCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  activeSection,
  onNavigate,
  cartCount,
  queueCount,
  onOpenCart,
}: NavbarProps) {
  const navItems: { id: Exclude<MainSection, 'admin'>; label: string }[] = [
    { id: 'menu-hoy', label: 'Menú de Hoy' },
    { id: 'menu', label: 'Menú' },
    { id: 'plan', label: 'Consultar tu Plan' },
    { id: 'cola', label: queueCount > 0 ? `Pedidos en Cola (${queueCount})` : 'Pedidos en Cola' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#181513] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Vector CATATUMBO Wordmark (clicking opens Admin Panel) */}
        <button
          type="button"
          onClick={() => onNavigate(activeSection === 'admin' ? 'menu-hoy' : 'admin')}
          title="Abrir panel administrativo"
          className="flex items-center text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB6B1D] rounded group"
        >
          <CatatumboWordmark className="h-6 sm:h-7 w-auto text-white group-hover:text-stone-200 transition-colors" />
        </button>

        {/* Zone 2: Clean 3 navigation links (Menú de Hoy, Menú, Consultar tu Plan) */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB6B1D] ${
                  isActive
                    ? 'text-[#EB6B1D] border-[#EB6B1D]'
                    : 'text-stone-300 border-transparent hover:text-white hover:border-white/30'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Pedir Domicilio</span>
            {cartCount > 0 && (
              <span className="font-mono-tabular bg-[#181513]/80 text-white px-1.5 py-0.5 rounded text-xs">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile quick navigation strip */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden border-t border-white/10 px-3 py-2 flex items-center justify-around gap-2 overflow-x-auto bg-[#1D1916]"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive ? 'bg-[#EB6B1D] text-white' : 'text-stone-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
