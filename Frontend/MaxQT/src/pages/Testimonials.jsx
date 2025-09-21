import React, { useEffect, useState } from "react";

const testimonialData = [
  { name: "Raul", title: "Ceo & Founder", quote: "Very Class A with Class A service by anyone I dealt with at Fortune Power Fastening." },
  { name: "Sara", title: "CEO", quote: "Fortune Power Fastening not only met that need but showed the flexibility to meet our demands while implementing time and cost saving processes." },
  { name: "Raj", title: "Store Owner", quote: "Today we can look back on a successful partnership during which we were able to reduce our outstanding debt and improve our cash flow." },
  { name: "Lilly", title: "Manager", quote: "The team at Fortune Power Fastening is knowledgeable, professional, and always ready to help with any questions or concerns." },
  { name: "John", title: "Contractor", quote: "I have been consistently impressed with the quality of their products and the reliability of their service." },
  { name: "Emily", title: "Designer", quote: "Fortune Power Fastening has become my go-to supplier for all my fastening needs. Their extensive product range and competitive pricing are unmatched." },
  { name: "Michael", title: "Engineer", quote: "The team at Fortune Power Fastening is knowledgeable, professional, and always ready to help with any questions or concerns." },
];

const ITEMS_PER_VIEW_DESKTOP = 3;
const ITEMS_PER_VIEW_TABLET = 2;
const ITEMS_PER_VIEW_MOBILE = 1;

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(ITEMS_PER_VIEW_DESKTOP);

  // Update items per view based on window width
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) { // small devices
        setItemsPerView(ITEMS_PER_VIEW_MOBILE);
      } else if (window.innerWidth < 1024) { // medium devices
        setItemsPerView(ITEMS_PER_VIEW_TABLET);
      } else {
        setItemsPerView(ITEMS_PER_VIEW_DESKTOP);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);
    return () => window.removeEventListener("resize", updateItemsPerView);
  }, []);

  // Auto slide on larger devices only
  useEffect(() => {
    // Only auto slide if more than 1 testimonial visible (tablet or desktop)
    if (itemsPerView === ITEMS_PER_VIEW_MOBILE) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + itemsPerView) % testimonialData.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [itemsPerView]);

  // Get visible testimonials based on current and itemsPerView
  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < itemsPerView; i++) {
      visible.push(testimonialData[(current + i) % testimonialData.length]);
    }
    return visible;
  };

  // Arrow handlers
  const handlePrev = () => {
    setCurrent((prev) =>
      (prev - itemsPerView + testimonialData.length) % testimonialData.length
    );
  };

  const handleNext = () => {
    setCurrent((prev) =>
      (prev + itemsPerView) % testimonialData.length
    );
  };

  return (
    <section className="w-full py-12 max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-2">TESTIMONIALS</h2>
      <div className="flex justify-center">
        <div className="w-20 h-1 bg-red-600 mb-6" />
      </div>
      <p className="text-center text-lg text-gray-900 mb-10">See What Our Customers Say</p>

      <div className="relative flex items-center justify-center">
        {/* Left arrow: show only on mobile and large device */}
        {itemsPerView === 1 && (
          <button
            onClick={handlePrev}
            aria-label="Previous"
            className="absolute left-0 z-10 bg-gray-300 border border-gray-300 rounded-full w-6 h-6 flex items-center justify-center text-xl hover:bg-red-50 transition"
          >
            &#8249;
          </button>
        )}

        <div className={`flex gap-8 justify-center w-full`}>
          {getVisibleTestimonials().map((item, idx) => (
            <div
              key={idx}
              className="  p-6 flex flex-col min-w-[280px] max-w-sm"
            >
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full mr-4" />
                <div>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-gray-800 text-sm">{item.title}</p>
                </div>
              </div>
              <blockquote className="text-red-700 text-xl mb-3"></blockquote>
              <p className="text-gray-900 text-semibold">{item.quote}</p>
              <blockquote className="text-red-700 text-xl mt-3"></blockquote>
            </div>
          ))}
        </div>

        {/* Right arrow: show only on mobile */}
        {itemsPerView === 1 && (
          <button
            onClick={handleNext}
            aria-label="Next"
            className="absolute right-0 z-10 bg-gray-300 border border-gray-300 rounded-full w-6 h-6 flex items-center justify-center text-2xl hover:bg-red-50 transition"
          >
            &#8250;
          </button>
        )}
      </div>

      {/* Pagination dots */}
      <div className="flex justify-center mt-8 space-x-3">
        {Array.from({ length: Math.ceil(testimonialData.length / itemsPerView) }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx * itemsPerView)}
            className={`w-3 h-3 rounded-full transition-colors ${
              idx === Math.floor(current / itemsPerView)
                ? "bg-red-600"
                : "bg-gray-300"
            }`}
            aria-label={`Go to testimonial page ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
