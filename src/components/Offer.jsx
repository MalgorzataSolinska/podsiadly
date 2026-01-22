import React from 'react';

export default function Offer() {
  const services = [
    {
      key: 'reno',
      src: '/images/proj1.jpg',
      title: 'Renovations & Remodeling',
      summary: 'Kitchens, bathrooms and living spaces — design coordination to final finishes.',
      details:
        'Full interior renovations: layout changes, plumbing & electrical updates, bespoke finishes and quality control. We manage trades and timelines to minimise disruption.',
    },
    {
      key: 'new',
      src: '/images/proj2.jpg',
      title: 'New Construction',
      summary: 'Turnkey builds — foundations, structure and interior fit-out.',
      details:
        'Complete project delivery from site prep and foundations to final fit-out. We coordinate structural works, building envelopes and finish carpentry with licensed trades.',
    },
    {
      key: 'pm',
      src: '/images/proj3.jpg',
      title: 'Project Management',
      summary: 'Planning, permits and on-site supervision for smooth delivery.',
      details:
        'We handle permit submissions, scheduling, budgeting and on-site coordination. Regular updates and quality inspections ensure projects run on time and on budget.',
    },
    {
      key: 'carp',
      src: '/images/hero.jpg',
      title: 'Custom Carpentry & Finishes',
      summary: 'Built-ins, cabinets and tailored interior details.',
      details:
        'Bespoke cabinetry, trim and finishes crafted to your specifications. We offer detailed mockups, material selection and precise installation for lasting results.',
    },
  ];

  const placeholder = '/images/placeholder.jpg';

  return (
    <section id='offer' className='py-12 px-4 bg-gray-100 text-gray-900'>
      <div className='max-w-6xl mx-auto'>
        <div className='text-center mb-8'>
          <h2 className='text-3xl font-extrabold'>Our Services</h2>
          <p className='mt-2 text-gray-600 max-w-2xl mx-auto'>
            Focused on quality workmanship: renovations, new builds, project management and custom finishes.
          </p>
        </div>

        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
          {services.map((s) => (
            <article key={s.key} className='group card relative rounded-lg overflow-hidden shadow-sm flex flex-col'>
              {/* image area (overlay sits only over image) */}
              <div className='relative w-full h-64 sm:h-72 overflow-hidden'>
                <img
                  src={s.src}
                  alt={s.title}
                  onError={(e) => (e.currentTarget.src = placeholder)}
                  className='card-img w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(.2,.9,.3,1)] group-hover:scale-105'
                  loading='lazy'
                />

                {/* small persistent label — hides on hover */}
                <div className='absolute left-3 bottom-3 bg-black/60 text-white text-sm px-2 py-1 rounded z-10 transition-opacity duration-200 group-hover:opacity-0'>
                  {s.title}
                </div>

                {/* overlay that appears on hover - only above image */}
                <div className='card-overlay absolute inset-0 flex items-end p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-out z-20 pointer-events-none'>
                  <div className='w-full bg-gradient-to-t from-black/80 to-transparent p-3 rounded'>
                    <h3 className='text-white text-lg font-semibold'>{s.title}</h3>
                    <div className='mt-2 text-sm text-white/90 max-h-36 overflow-auto'>{s.details}</div>
                    {/* removed per-card request button to keep single CTA below */}
                  </div>
                </div>
              </div>

              {/* removed bottom duplicated title/footer to avoid overlap */}
            </article>
          ))}
        </div>

        <div className='mt-8 text-center'>
          <p className='text-sm text-gray-600 mb-3'>
            Free, no‑obligation estimate — reply within 48h.
          </p>
          <a
            href='#contact'
            className='inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-md shadow transition'
            aria-label='Request a free estimate'
          >
            Request a free estimate
          </a>
        </div>
      </div>
    </section>
  );
}
