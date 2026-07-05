import { useState } from 'react';
import { SHOP } from '../data';

const nav = [
  { href: '#home', label: 'होम' },
  { href: '#owner', label: 'मालिक' },
  { href: '#services', label: 'सेवाएँ' },
  { href: '#gallery', label: 'गैलरी' },
  { href: '#why', label: 'क्यों हम?' },
  { href: '#contact', label: 'संपर्क' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-red-800 via-red-700 to-red-800 text-white shadow-lg border-b-4 border-amber-400">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-amber-400 text-red-800 flex items-center justify-center text-2xl font-bold shadow-md">
            ⚒️
          </div>
          <div className="leading-tight">
            <div className="font-hindi font-bold text-lg sm:text-xl text-amber-100">
              {SHOP.name}
            </div>
            <div className="text-[10px] sm:text-xs text-amber-200/90 uppercase tracking-wider">
              Welding • Gate • Grill • Railing
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 font-hindi">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="px-4 py-2 rounded-md hover:bg-red-900/60 transition font-semibold"
            >
              {n.label}
            </a>
          ))}
          <a
            href={`tel:${SHOP.phone}`}
            className="ml-2 px-4 py-2 rounded-md bg-amber-400 text-red-900 font-bold hover:bg-amber-300 transition shadow"
          >
            📞 {SHOP.phone}
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 rounded-md bg-red-900/60 hover:bg-red-900"
          aria-label="Menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-red-900 border-t border-red-700 font-hindi">
          <div className="px-4 py-3 flex flex-col gap-1">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-md hover:bg-red-800 font-semibold"
              >
                {n.label}
              </a>
            ))}
            <a
              href={`tel:${SHOP.phone}`}
              className="mt-2 px-3 py-2 rounded-md bg-amber-400 text-red-900 font-bold text-center"
            >
              📞 कॉल करें: {SHOP.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
