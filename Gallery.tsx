import { FEATURES } from '../data';

export default function WhyUs() {
  return (
    <section id="why" className="py-16 md:py-24 bg-red-800 text-white relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400" />
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-amber-400 text-red-900 font-semibold rounded-full text-sm mb-3 font-hindi">
            क्यों चुनें हमें?
          </div>
          <h2 className="font-hindi text-3xl md:text-5xl font-extrabold text-amber-200 text-shadow-strong">
            विश्वास और गुणवत्ता का नाम
          </h2>
          <p className="mt-3 text-amber-100/90 max-w-2xl mx-auto font-hindi">
            बड़हिया एवं आस-पास के क्षेत्रों में हमारा नाम मजबूत काम और उचित रेट के लिए प्रसिद्ध है।
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={i}
              className="bg-red-900/60 backdrop-blur rounded-2xl p-6 border border-red-600 hover:border-amber-400 hover:bg-red-900 transition group"
            >
              <div className="text-5xl mb-3 group-hover:scale-110 transition">{f.icon}</div>
              <h3 className="font-hindi text-xl font-bold text-amber-200 mb-2">{f.title}</h3>
              <p className="text-amber-50/90 font-hindi">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { num: '1000+', label: 'खुश ग्राहक' },
            { num: '50+', label: 'वर्षों का अनुभव' },
            { num: '100%', label: 'गुणवत्ता गारंटी' },
            { num: '24/7', label: 'सेवा उपलब्ध' },
          ].map((s, i) => (
            <div key={i} className="text-center bg-amber-400 text-red-900 rounded-2xl py-6 px-3 shadow-xl">
              <div className="text-3xl md:text-4xl font-extrabold">{s.num}</div>
              <div className="font-hindi font-bold mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
