import React from 'react';

const projects = [
  {
    id: 'kitchen-reno',
    src: '/images/proj1.jpg',
    title: 'Kitchen Renovation',
    summary: 'Full kitchen overhaul — layout, cabinets, electrical and finishes.',
    date: '2024',
  },
  {
    id: 'bath-remodel',
    src: '/images/proj2.jpg',
    title: 'Bathroom Remodel',
    summary: 'Modern bathroom with wet-room shower and underfloor heating.',
    date: '2023',
  },
  {
    id: 'new-build-house',
    src: '/images/proj3.jpg',
    title: 'New Build — Family Home',
    summary: 'Turnkey new construction: foundations, structure, interiors.',
    date: '2022',
  },
  {
    id: 'loft-extension',
    src: '/images/proj4.jpg',
    title: 'Loft Extension',
    summary: 'Loft conversion with structural reinforcement and insulation.',
    date: '2023',
  },
];

export default function RecentProjects() {
  const placeholder = '/images/placeholder.jpg';

  return (
    <section id="recentProjects" className="py-20 px-4 sm:px-6 scroll-mt-20 pb-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-extrabold">Recent projects</h2>
          <p className="mt-2 text-gray-600">Selected projects — renovations, new builds, extensions and bespoke finishes</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.id}
              className="group relative rounded-lg shadow-lg overflow-hidden"
            >
              {/* image */}
              <img
                src={p.src}
                alt={p.title}
                onError={(e) => (e.currentTarget.src = placeholder)}
                className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />

              {/* dark overlay that appears on hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* overlay content */}
              <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div />
                <div className="text-white">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-white/90">{p.summary}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-white/70">{p.date}</span>
                    <a
                      href={`/projects/${p.id}`}
                      className="pointer-events-auto inline-block bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-3 py-2 rounded-md shadow"
                      aria-label={`Open ${p.title}`}
                    >
                      View project
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* decorative separator */}
        <div className="mt-12">
          <svg viewBox="0 0 1200 120" className="w-full h-12 block" preserveAspectRatio="none" aria-hidden>
            <path d="M0 0 C 300 80 900 0 1200 60 L1200 120 L0 120 Z" fill="#f3f4f6" />
          </svg>
        </div>
      </div>
    </section>
  );
}
