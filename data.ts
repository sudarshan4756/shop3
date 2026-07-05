import { SHOP } from '../data';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-amber-100 via-yellow-50 to-amber-200"
    >
      {/* decorative sparks */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-2 h-2 bg-orange-500 rounded-full animate-spark" />
        <div className="absolute top-20 right-20 w-1.5 h-1.5 bg-yellow-500 rounded-full animate-spark" style={{ animationDelay: '0.3s' }} />
        <div className="absolute bottom-16 left-1/4 w-2 h-2 bg-red-500 rounded-full animate-spark" style={{ animationDelay: '0.6s' }} />
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-orange-400 rounded-full animate-spark" style={{ animationDelay: '0.9s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-20 grid md:grid-cols-2 gap-10 items-center relative">
        {/* Left content */}
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-red-100 border border-red-300 rounded-full text-red-800 text-sm font-semibold font-hindi mb-5">
            🚩 श्री गणेशाय नमः
          </div>

          <p className="font-hindi text-red-700 text-lg md:text-xl font-semibold mb-3">
            {SHOP.tagline}
          </p>

          <h1 className="font-hindi text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-red-800 leading-tight text-shadow-strong">
            {SHOP.name}
          </h1>

          <p className="mt-5 text-gray-700 text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
            हमारे यहाँ <span className="font-bold text-red-700">लोहा और स्टील</span> का हर प्रकार का बेहतरीन कार्य किया जाता है — <span className="font-hindi">गेट, ग्रिल, खिड़की, शटर, रेलिंग</span> एवं अन्य।
          </p>

          <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
            <a
              href={`tel:${SHOP.phone}`}
              className="px-6 py-3 rounded-full bg-red-700 hover:bg-red-800 text-white font-bold shadow-lg hover:shadow-xl transition flex items-center gap-2"
            >
              📞 अभी कॉल करें
            </a>
            <a
              href={`https://wa.me/91${SHOP.phone}?text=Namaste,%20मुझे%20वेल्डिंग%20काम%20की%20जानकारी%20चाहिए`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg hover:shadow-xl transition flex items-center gap-2"
            >
              💬 WhatsApp
            </a>
            <a
              href="#services"
              className="px-6 py-3 rounded-full bg-white text-red-800 font-bold border-2 border-red-700 hover:bg-red-50 transition"
            >
              हमारी सेवाएँ →
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start text-sm">
            <div className="flex items-center gap-2 bg-white/70 px-3 py-2 rounded-lg shadow-sm">
              <span className="text-xl">⭐</span>
              <span className="font-semibold">50+ वर्षों का अनुभव</span>
            </div>
            <div className="flex items-center gap-2 bg-white/70 px-3 py-2 rounded-lg shadow-sm">
              <span className="text-xl">✅</span>
              <span className="font-semibold">100% गारंटी</span>
            </div>
            <div className="flex items-center gap-2 bg-white/70 px-3 py-2 rounded-lg shadow-sm">
              <span className="text-xl">💯</span>
              <span className="font-semibold">बेहतरीन फ़िनिश</span>
            </div>
          </div>
        </div>

        {/* Right visual - stylized banner card */}
        <div className="relative animate-float">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-amber-300 bg-gradient-to-br from-yellow-50 to-amber-100 p-6 sm:p-8">
            <div className="text-center">
              <div className="text-4xl mb-2">🕉️</div>
              <div className="font-hindi text-red-800 font-bold text-lg mb-1">|| श्री गणेशाय नमः ||</div>
              <div className="font-hindi text-red-600 font-semibold text-sm mb-4">भव्य एवं मजबूत काम का एकमात्र विश्वास!</div>
              <h2 className="font-hindi text-3xl sm:text-4xl font-extrabold text-red-700 text-shadow-strong mb-4">
                भगत जी वेल्डिंग दुकान
              </h2>

              <div className="grid grid-cols-2 gap-3 my-6">
                {[
                  { emoji: '🚪', label: 'गेट' },
                  { emoji: '🏛️', label: 'ग्रिल' },
                  { emoji: '🪟', label: 'खिड़की' },
                  { emoji: '🪜', label: 'रेलिंग' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-white rounded-xl p-4 shadow-md border-2 border-amber-200 hover:border-red-400 transition"
                  >
                    <div className="text-3xl mb-1">{item.emoji}</div>
                    <div className="font-hindi font-bold text-red-800">{item.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-red-700 text-white rounded-xl py-3 px-4 font-hindi font-bold text-lg shadow-inner">
                📞 संपर्क: {SHOP.phone}
              </div>
            </div>
          </div>

          {/* Corner badge */}
          <div className="absolute -top-3 -right-3 bg-amber-400 text-red-900 font-bold text-xs px-4 py-2 rounded-full shadow-lg rotate-12">
            बड़हिया, बिहार
          </div>
        </div>
      </div>
    </section>
  );
}
