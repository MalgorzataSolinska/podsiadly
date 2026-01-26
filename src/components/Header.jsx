import React, { useState, useEffect, useRef } from 'react';
import Logo from './Logo';

export default function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e) => {
      if (open && menuRef.current && !menuRef.current.contains(e.target) && !btnRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClickOutside);
    };
  }, [open]);



  const handleScroll = (id) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elPosition = elRect - bodyRect;
      const offsetPosition = elPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const links = [
    { id: 'about', label: 'About' },
    { id: 'offer', label: 'Offer' },
    { id: 'recentProjects', label: 'Recent Projects' },
  ];

  return (
    <header className='fixed w-full bg-primary-dark text-white shadow-md z-50'>
      {/* container with fixed height so font changes don't affect layout */}
      <div className='mx-auto max-w-7xl h-16 flex items-center justify-center relative px-4 md:px-6'>
        {/* Logo fixed left */}
        <div className='absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-3 whitespace-nowrap flex-shrink-0'>
          <button
            type='button'
            onClick={() => {
              setOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label='Go to top / Home'
            className='flex items-center gap-3 focus:outline-none'
          >
              <Logo
                height={72}
                markWidth={120}
                markHeight={72}
                markSpacing={12}
                mainText='PODSIADLY'
                subText='CONSTRUCTION'
              />
         
            
          </button>
        </div>

        {/* Center area kept empty so header stays visually balanced */}
        <div className='flex-1' />

        {/* Menu fixed right on desktop */}
        <nav className='hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 items-center gap-6'>
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => handleScroll(l.id)}
              className='text-sm px-2 py-1 rounded-md hover:text-accent hover:bg-white/5 transition focus:outline-none focus:ring-2 focus:ring-accent/40'
            >
              {l.label}
            </button>
          ))}
          <a
            href='#contact'
            onClick={() => setOpen(false)}
            className='ml-2 inline-block bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-3 py-1.5 rounded-md shadow-sm transition'
          >
            Contact
          </a>
        </nav>

        {/* Hamburger fixed right on mobile */}
        <div className='absolute right-4 top-1/2 -translate-y-1/2 md:hidden'>
          <button
            ref={btnRef}
            aria-expanded={open}
            aria-label='Toggle menu'
            onClick={() => setOpen((s) => !s)}
            className='p-2 rounded-md bg-white/10 hover:bg-white/20 transition focus:outline-none focus:ring-2 focus:ring-white/30'
          >
            <svg className='w-6 h-6' viewBox='0 0 24 24' fill='none' stroke='currentColor' aria-hidden='true'>
              {open ? (
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12' />
              ) : (
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M4 6h16M4 12h16M4 18h16' />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown panel */}
      <div
        ref={menuRef}
        className={`md:hidden transform transition-[max-height,opacity] duration-300 origin-top w-full bg-primary-dark/95 overflow-hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className='px-4 pb-6 pt-4 space-y-2'>
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => handleScroll(l.id)}
              className='w-full text-left px-3 py-2 rounded-md hover:bg-white/5 transition text-base'
            >
              {l.label}
            </button>
          ))}
          <div className='pt-3 border-t border-white/10'>
            <a
              href='#contact'
              onClick={() => setOpen(false)}
              className='inline-block mt-3 bg-indigo-600 text-white px-4 py-2 rounded-md shadow'
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
