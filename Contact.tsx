import { SHOP, OWNER } from '../data';

export default function Owner() {
  return (
    <section id="owner" className="py-16 md:py-24 bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-100 rounded-full blur-3xl opacity-40 -translate-y-20 translate-x-20" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-200 rounded-full blur-3xl opacity-40 translate-y-20 -translate-x-20" />

      <div className="max-w-6xl mx-auto px-4 relative">
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-1 bg-red-100 text-red-700 font-semibold rounded-full text-sm mb-3 font-hindi">
            हमारे मालिक • Meet the Owner
          </div>
          <h2 className="font-hindi text-3xl md:text-5xl font-extrabold text-red-800 text-shadow-strong">
            श्री {OWNER.name} जी
          </h2>
          <p className="font-hindi text-red-600 font-semibold mt-2 text-lg">
            ({OWNER.alias}) — {OWNER.role}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Photo */}
          <div className="relative mx-auto max-w-sm w-full">
            {/* Decorative frame */}
            <div className="absolute -inset-3 bg-gradient-to-br from-amber-400 via-red-500 to-amber-400 rounded-3xl blur-md opacity-60" />
            <div className="relative rounded-3xl overflow-hidden border-8 border-white shadow-2xl bg-white">
              <img
                src="/images/owner.jpg"
                alt={`${OWNER.name} - ${SHOP.name} के मालिक`}
                className="w-full h-auto object-cover"
                onError={(e) => {
                  const t = e.currentTarget;
                  t.onerror = null;
                  t.src =
                    'data:image/svg+xml;utf8,' +
                    encodeURIComponent(
                      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="#fef3c7"/><text x="50%" y="42%" text-anchor="middle" font-family="serif" font-size="22" fill="#b91c1c" font-weight="bold">श्री जय किशोर सिंह</text><text x="50%" y="50%" text-anchor="middle" font-family="serif" font-size="18" fill="#b91c1c">(भगत जी)</text><text x="50%" y="60%" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#78350f">public/images/owner.jpg</text></svg>`
                    );
                }}
              />
            </div>

            {/* Experience badge - top */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-amber-400 to-yellow-500 text-red-900 rounded-full shadow-2xl border-4 border-white w-24 h-24 flex flex-col items-center justify-center rotate-6">
              <div className="text-2xl font-extrabold leading-none">50+</div>
              <div className="text-[10px] font-hindi font-bold mt-0.5 leading-tight text-center px-1">वर्षों का<br/>अनुभव</div>
            </div>

            {/* Name badge - bottom */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-red-700 text-white px-5 py-2 rounded-full shadow-xl font-hindi font-bold text-sm whitespace-nowrap border-4 border-amber-300">
              🚩 भगत जी
            </div>
          </div>

          {/* Content */}
          <div className="text-center md:text-left">
            <div className="inline-block text-5xl mb-3">🙏</div>

            {/* Name card */}
            <div className="bg-white rounded-2xl p-5 border-2 border-amber-300 shadow-lg mb-5">
              <div className="font-hindi text-red-800 font-bold text-2xl md:text-3xl leading-tight">
                श्री जय किशोर सिंह
              </div>
              <div className="font-hindi text-red-600 font-semibold text-lg mt-1">
                उपनाम: <span className="text-red-800">भगत जी</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="bg-red-700 text-white px-3 py-1 rounded-full text-xs font-hindi font-bold">
                  ⚒️ संस्थापक एवं मालिक
                </span>
                <span className="bg-amber-400 text-red-900 px-3 py-1 rounded-full text-xs font-hindi font-bold">
                  🏆 50+ वर्षों का अनुभव
                </span>
              </div>
            </div>

            <blockquote className="font-hindi text-lg md:text-xl text-red-800 font-bold leading-relaxed mb-4 italic border-l-4 border-red-500 pl-4">
              "हमारा वादा है — मजबूत काम, उचित रेट, और समय पर डिलीवरी।"
            </blockquote>

            <p className="font-hindi text-gray-700 leading-relaxed mb-4">
              नमस्कार 🙏 <br />
              मैं <span className="font-bold text-red-700">जय किशोर सिंह (भगत जी)</span>, <span className="font-bold">{SHOP.name}</span> का मालिक हूँ। पिछले <span className="font-bold text-red-700">50 वर्षों से अधिक</span> से मैं और मेरी टीम <span className="font-semibold">बड़हिया एवं आस-पास</span> के इलाकों में लोहा और स्टील का बेहतरीन कार्य कर रहे हैं।
            </p>

            <p className="font-hindi text-gray-700 leading-relaxed mb-6">
              आधी सदी के अनुभव ने हमें सिखाया है कि <span className="font-bold text-red-700">गुणवत्ता और विश्वास</span> ही किसी कारीगर की असली पहचान है। हर काम मैं स्वयं जाँचता हूँ ताकि आपको मिले <span className="font-bold text-red-700">भव्य एवं मजबूत</span> फ़िनिश।
            </p>

            {/* Trust points */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-white rounded-xl p-3 border-2 border-amber-200 shadow-sm">
                <div className="text-2xl">🛠️</div>
                <div className="font-hindi font-bold text-red-800 text-sm">व्यक्तिगत निगरानी</div>
              </div>
              <div className="bg-white rounded-xl p-3 border-2 border-amber-200 shadow-sm">
                <div className="text-2xl">🤝</div>
                <div className="font-hindi font-bold text-red-800 text-sm">विश्वसनीय सेवा</div>
              </div>
              <div className="bg-white rounded-xl p-3 border-2 border-amber-200 shadow-sm">
                <div className="text-2xl">🏅</div>
                <div className="font-hindi font-bold text-red-800 text-sm">50+ वर्ष अनुभव</div>
              </div>
              <div className="bg-white rounded-xl p-3 border-2 border-amber-200 shadow-sm">
                <div className="text-2xl">💯</div>
                <div className="font-hindi font-bold text-red-800 text-sm">संतुष्टि गारंटी</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <a
                href={`tel:${SHOP.phone}`}
                className="px-5 py-2.5 rounded-full bg-red-700 hover:bg-red-800 text-white font-bold shadow-lg transition"
              >
                📞 भगत जी से बात करें
              </a>
              <a
                href={`https://wa.me/91${SHOP.phone}?text=Namaste%20Bhagat%20Ji,%20मुझे%20वेल्डिंग%20काम%20की%20जानकारी%20चाहिए`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg transition"
              >
                💬 WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
