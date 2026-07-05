import { SERVICES } from '../data';

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-white stripe-bg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1 bg-red-100 text-red-700 font-semibold rounded-full text-sm mb-3 font-hindi">
            हमारी सेवाएँ • Our Services
          </div>
          <h2 className="font-hindi text-3xl md:text-5xl font-extrabold text-red-800 text-shadow-strong">
            हमारे यहाँ उपलब्ध मुख्य सेवाएँ
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            लोहा और स्टील से जुड़े हर प्रकार के कार्य — मजबूत, टिकाऊ और आकर्षक फ़िनिश के साथ।
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => (
            <div
              key={i}
              className="group relative bg-gradient-to-br from-amber-50 to-white rounded-2xl p-6 border-2 border-amber-200 hover:border-red-500 shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-100 rounded-bl-3xl rounded-tr-2xl opacity-50 group-hover:bg-red-200 transition" />
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-red-700 text-white flex items-center justify-center text-3xl mb-4 shadow-lg group-hover:scale-110 transition">
                  {s.icon}
                </div>
                <h3 className="font-hindi text-xl font-bold text-red-800 mb-1">
                  {s.title}
                </h3>
                <div className="text-xs text-red-600 font-semibold mb-3 uppercase tracking-wide">
                  {s.titleEn}
                </div>
                <p className="text-gray-700 font-hindi leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
