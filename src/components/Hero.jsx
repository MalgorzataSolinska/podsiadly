import React, { useEffect } from 'react';

export default function Hero() {
  // Fix mobile 100vh issues: set --vh = 1% of viewport height
  useEffect(() => {
    const setVh = () => document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
    setVh();
    window.addEventListener('resize', setVh);
    return () => window.removeEventListener('resize', setVh);
  }, []);

  return (
    <header
      role='banner'
      className='relative overflow-hidden bg-gray-900 text-white'
      // use calc(var(--vh) * 100) so hero fills viewport reliably on mobile and desktop
      style={{ height: 'calc(var(--vh, 1vh) * 100)' }}
    >
      {/* Background image with subtle dark overlay */}
      <div
        className='absolute inset-0 bg-cover bg-center'
        style={{ backgroundImage: "url('/images/hero.jpg')" }}
        aria-hidden='true'
      />
      <div className='absolute inset-0 bg-black/50 pointer-events-none' />

      <div className='relative z-10 max-w-6xl mx-auto px-4 py-20 sm:py-28 lg:py-36 flex items-center h-full'>
        <div className='w-full grid gap-8 lg:grid-cols-2 items-center'>
          <div>
            <h1 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight'>
              Craftsmanship. Reliability. Trust.
            </h1>

            <p className='mt-4 text-lg sm:text-xl text-white/90 max-w-xl'>
              We are a family-run company delivering high-quality services for over 30 years. Combining traditional
              craftsmanship with modern standards to ensure client satisfaction.
            </p>

            <div className='mt-6 flex flex-wrap gap-3'>
              <a
                href='#contact'
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('contact');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className='inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md shadow transition'
              >
                Contact Us
              </a>
              <a
                href='#recentProjects'
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('recentProjects');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className='inline-flex items-center border border-white/20 text-white/95 px-4 py-2 rounded-md hover:bg-white/5 transition'
              >
                View Projects
              </a>
            </div>
          </div>

          {/* Decorative / supportive image shown on large screens only */}
          <div className='hidden lg:block'>
            <div className='rounded-lg overflow-hidden shadow-lg'>
              <img
                src='/images/hero.jpg'
                alt='Workshop / company overview'
                className='w-full h-56 object-cover sm:h-72 md:h-80'
                loading='lazy'
                onError={(e) => (e.currentTarget.style.display = 'none')}
              />
            </div>
          </div>
        </div>
      </div>

      {/* subtle gradient bottom */}
      <div className='absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-gray-900 to-transparent pointer-events-none' />
    </header>
  );
}
