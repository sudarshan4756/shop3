import { GALLERY, SHOP } from '../data';

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 md:py-24 bg-gradient-to-b from-amber-50 to-amber-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-red-100 text-red-700 font-semibold rounded-full text-sm mb-3 font-hindi">
            हमारा कार्य • Our Work
          </div>
          <h2 className="font-hindi text-3xl md:text-5xl font-extrabold text-red-800 text-shadow-strong">
            कार्य की झलक
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto font-hindi">
            नीचे कुछ नमूने दिए गए हैं — हम आपकी पसंद के अनुसार कस्टम डिज़ाइन भी बनाते हैं।
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY.map((g, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl shadow-lg border-4 border-white hover:border-amber-400 transition-all"
            >
              <img
                src={g.img}
                alt={g.title}
                loading="lazy"
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="font-hindi text-white text-xl font-bold text-shadow-strong">
                  {g.title}
                </div>
              </div>
              <div className="absolute top-3 right-3 bg-amber-400 text-red-900 text-xs font-bold px-3 py-1 rounded-full shadow">
                भगत जी
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={`https://wa.me/91${SHOP.phone}?text=मुझे%20अपने%20डिज़ाइन%20के%20लिए%20कोटेशन%20चाहिए`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg transition"
          >
            💬 अपना डिज़ाइन WhatsApp पर भेजें
          </a>
        </div>
      </div>
    </section>
  );
}
