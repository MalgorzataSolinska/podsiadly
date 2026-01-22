import React from 'react';

export default function Contact() {
  return (
    <section id='contact' className='py-20 px-4 md:px-6 bg-primary-dark text-white'>
      <div className='max-w-6xl mx-auto grid gap-8 md:grid-cols-2 items-start'>
        <div className='space-y-6'>
          <h2 className='text-3xl font-heading font-extrabold'>Contact Us</h2>
       

          <address className='not-italic space-y-4 text-sm text-gray-100'>
            <div className='flex items-start gap-3'>
              <span aria-hidden>📍</span>
              <div>
                <div className='font-medium'>Podsiadly Construction</div>
                <a
                  href='https://maps.google.com/?q=565+Quartz+St,+Redwood+City+CA+94063,+USA'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='underline text-white'
                >
                  565 Quartz St, Redwood City CA 94063, USA
                </a>
              </div>
            </div>

            <div className='flex items-center gap-3'>
              <span aria-hidden>📞</span>
              <a href='tel:+15551234567' className='underline text-white'>
                +1 555 123 4567
              </a>
            </div>

            <div className='flex items-center gap-3'>
              <span aria-hidden>✉️</span>
              <a href='mailto:contact@podsiadly.com' className='underline text-white'>
                contact@podsiadly.com
              </a>
            </div>
          </address>

          <p className='text-sm text-gray-300'>
            Email or call to arrange a site visit — we’ll provide a clear, no‑obligation estimate.
          </p>
        </div>

        <div className='rounded-lg overflow-hidden shadow-lg'>
          <iframe
            title='Company Location'
            src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019678648659!2d-122.23456768468196!3d37.48521597981267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb5e8c1234567%3A0xabcdef1234567890!2s565%20Quartz%20St%2C%20Redwood%20City%2C%20CA%2094063%2C%20USA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus'
            width='100%'
            height='100%'
            style={{ minHeight: 260, border: 0 }}
            allowFullScreen=''
            loading='lazy'
            referrerPolicy='no-referrer-when-downgrade'
          />
        </div>
      </div>
    </section>
  );
}
