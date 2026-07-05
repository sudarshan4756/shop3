import { SHOP, OWNER } from '../data';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-red-900 to-red-950 text-amber-100 pt-12 pb-6 border-t-4 border-amber-400">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-amber-400 text-red-900 flex items-center justify-center text-2xl font-bold">
                ⚒️
              </div>
              <div>
                <div className="font-hindi font-bold text-xl text-amber-200">{SHOP.name}</div>
                <div className="text-xs text-amber-300/80">{SHOP.nameEn}</div>
              </div>
            </div>
            <p className="font-hindi text-amber-100/90 text-sm leading-relaxed">
              {SHOP.tagline} हमारे यहाँ लोहा एवं स्टील का हर प्रकार का बेहतरीन कार्य किया जाता है।
            </p>
            <div className="mt-3 text-sm font-hindi text-amber-200/90">
              <span className="opacity-80">मालिक:</span>{' '}
              <span className="font-bold text-amber-200">श्री {OWNER.name} ({OWNER.alias})</span>
              <div className="text-xs text-amber-300/80 mt-0.5">🏆 {OWNER.experience} वर्षों का अनुभव</div>
            </div>
          </div>

          <div>
            <h4 className="font-hindi font-bold text-amber-300 text-lg mb-3">त्वरित लिंक</h4>
            <ul className="space-y-2 font-hindi text-amber-100/90">
              <li><a href="#home" className="hover:text-amber-300">होम</a></li>
              <li><a href="#services" className="hover:text-amber-300">सेवाएँ</a></li>
              <li><a href="#gallery" className="hover:text-amber-300">गैलरी</a></li>
              <li><a href="#why" className="hover:text-amber-300">क्यों हम?</a></li>
              <li><a href="#contact" className="hover:text-amber-300">संपर्क</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-hindi font-bold text-amber-300 text-lg mb-3">संपर्क</h4>
            <ul className="space-y-2 text-amber-100/90 text-sm">
              <li className="flex items-start gap-2">
                <span>📍</span>
                <span className="font-hindi">{SHOP.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <a href={`tel:${SHOP.phone}`} className="font-bold hover:text-amber-300">{SHOP.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <span>💬</span>
                <a
                  href={`https://wa.me/91${SHOP.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:text-amber-300"
                >
                  WhatsApp पर चैट करें
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-red-800 pt-5 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-amber-200/80">
          <div className="font-hindi text-center md:text-left">
            © {new Date().getFullYear()} {SHOP.name}. सर्वाधिकार सुरक्षित।
          </div>
          <div className="font-hindi">
            बनाया गया ❤️ के साथ बड़हिया, बिहार में
          </div>
        </div>
      </div>
    </footer>
  );
}
