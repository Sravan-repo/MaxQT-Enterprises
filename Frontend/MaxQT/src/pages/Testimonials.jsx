import React, { useEffect, useState } from 'react';

const testimonialData = [
  { name: "Raul", title: "Ceo & Founder", quote: "Very Class A with Class A service by anyone I dealt with at Fortune Power Fastening." },
  { name: "Sara", title: "CEO", quote: 'Fortune Power Fastening not only met that need but showed the flexibility to meet our demands while implementing time and cost saving processes.' },
  { name: "Raj", title: "Store Owner", quote: "Today we can look back on a successful partnership during which we were able to reduce our outstanding debt and improve our cash flow." },
  { name: "Lilly", title: "Manager", quote: "The team at Fortune Power Fastening is knowledgeable, professional, and always ready to help with any questions or concerns." },
  { name: "John", title: "Contractor", quote: "I have been consistently impressed with the quality of their products and the reliability of their service." },
  { name: "Emily", title: "Designer", quote: "Fortune Power Fastening has become my go-to supplier for all my fastening needs. Their extensive product range and competitive pricing are unmatched." },
  { name: "Michael", title: "Engineer", quote: "The team at Fortune Power Fastening is knowledgeable, professional, and always ready to help with any questions or concerns." }
];

const ITEMS_PER_VIEW = 3;

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + ITEMS_PER_VIEW) % testimonialData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Get testimonials to display
  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < ITEMS_PER_VIEW; i++) {
      visible.push(testimonialData[(current + i) % testimonialData.length]);
    }
    return visible;
  };

  const handlePrev = () => {
    setCurrent((prev) =>
      (prev - ITEMS_PER_VIEW + testimonialData.length) % testimonialData.length
    );
  };

  const handleNext = () => {
    setCurrent((prev) =>
      (prev + ITEMS_PER_VIEW) % testimonialData.length
    );
  };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 24, textAlign: 'center', position: 'relative' }}>
      <h2 style={{ fontWeight: 700, fontSize: 32 }}>TESTIMONIALS</h2>
      <p style={{ color: '#888', marginBottom: 32 }}>See What Our Customers Say</p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
        <button
          onClick={handlePrev}
          style={{
            background: '#fff',
            border: '1px solid #ddd',
            borderRadius: '50%',
            width: 36,
            height: 36,
            marginRight: 16,
            fontSize: 20,
            cursor: 'pointer',
            outline: 'none',
          }}
          aria-label="Previous"
        >&lt;</button>

        <div style={{
          display: 'flex',
          gap: '24px',
          width: 990,
          justifyContent: 'center'
        }}>
          {getVisibleTestimonials().map((item, idx) => (
            <div key={idx}
              style={{
                // background: '#fff',
                // borderRadius: 16,
                // boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                // padding: 24,
                textAlign: 'left',
                minWidth: 280,
                flex: '1 1 0'
              }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: 16 }}>
                <div style={{ width: 64, height: 64, background: '#eee', borderRadius: '50%', marginRight: 16 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 18 }}>{item.name}</div>
                  <div style={{ color: '#888', fontSize: 14 }}>{item.title}</div>
                </div>
              </div>
              <div style={{ color: '#a94442', fontSize: 26, marginBottom: 12 }}></div>
              <div style={{ color: '#333', fontStyle: 'italic', marginBottom: 12 }}>{item.quote}</div>
              <div style={{ color: '#a94442', fontSize: 26 }}></div>
            </div>
          ))}
        </div>

        <button
          onClick={handleNext}
          style={{
            background: '#fff',
            border: '1px solid #ddd',
            borderRadius: '50%',
            width: 36,
            height: 36,
            marginLeft: 16,
            fontSize: 20,
            cursor: 'pointer',
            outline: 'none',
          }}
          aria-label="Next"
        >&gt;</button>
      </div>
      <div style={{ marginTop: 20 }}>
        {Array.from({ length: Math.ceil(testimonialData.length / ITEMS_PER_VIEW) }).map((_, idx) => (
          <span key={idx} style={{
            display: 'inline-block', width: 10, height: 10,
            borderRadius: '50%',
            margin: '0 4px',
            background: idx === Math.floor(current / ITEMS_PER_VIEW) ? '#a94442' : '#ccc'
          }} />
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
