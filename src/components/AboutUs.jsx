import React, { useState, useEffect } from 'react';

export default function AboutUs() {
  const images = ['/images/about-1.jpg', '/images/about-2.jpg', '/images/about-3.jpg', '/images/about-4.jpg'];
  const placeholder = '/images/placeholder.jpg';

  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), 4000);
    return () => clearInterval(t);
  }, [images.length]);

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <section id='about' className='py-16 px-4 bg-white text-gray-800'>
      <div className='max-w-6xl mx-auto grid gap-8 md:grid-cols-3 items-center'>
        {/* left: image carousel (hidden on small portrait via .show-carousel class) */}
        <div className='show-carousel relative rounded-lg overflow-hidden shadow-lg h-64 md:h-96 md:col-span-1'>
          {images.map((src, i) => (
            <img
              key={src + i}
              src={src}
              alt={`About us ${i + 1}`}
              onError={(e) => (e.currentTarget.src = placeholder)}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                i === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              loading='lazy'
            />
          ))}

          <button
            onClick={prev}
            aria-label='Previous about image'
            className='absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white px-2 py-1 rounded-full shadow'
          >
            ‹
          </button>
          <button
            onClick={next}
            aria-label='Next about image'
            className='absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white px-2 py-1 rounded-full shadow'
          >
            ›
          </button>

          <div className='absolute left-0 right-0 bottom-3 flex justify-center gap-2 px-4'>
            {images.map((_, i) => (
              <button
                key={`dot-${i}`}
                onClick={() => setIndex(i)}
                aria-label={`Show about image ${i + 1}`}
                className={`w-10 h-10 rounded overflow-hidden border-2 ${
                  i === index ? 'border-indigo-600' : 'border-white/60'
                } shadow-sm bg-white/10`}
              >
                <img
                  src={images[i]}
                  alt=''
                  onError={(e) => (e.currentTarget.src = placeholder)}
                  className='w-full h-full object-cover'
                />
              </button>
            ))}
          </div>
        </div>

        {/* right: text + owner */}
        <div className='space-y-6 md:col-span-2'>
          <h2 className='text-3xl font-extrabold'>About Us</h2>

          <div className='prose max-w-none text-gray-700'>
            <p>
              We are a family-run company delivering high-quality services for over 30 years. Our approach combines
              traditional craftsmanship with modern standards to ensure reliability and customer satisfaction.
            </p>
            <p>
              We take pride in every project and offer tailored solutions, clear communication, and professional advice
              at every stage of cooperation.
            </p>
          </div>

          <div className='mt-2 flex items-center gap-4'>
            <img
              src='/images/owner.png'
              alt='Owner — Tomasz Podsiadly'
              onError={(e) => (e.currentTarget.src = placeholder)}
              className='w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border shadow-md'
            />
            <div>
              <p className='font-semibold'>Tomasz Podsiadly</p>
              <p className='text-sm text-gray-500'>Owner — 30+ years experience</p>
              <p className='mt-2 text-sm text-gray-600 max-w-md'>
                Hands-on supervisor on most projects, focused on clear timelines, dependable craftsmanship and client
                communication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
