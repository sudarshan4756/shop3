import Header from './components/Header';
import Hero from './components/Hero';
import Owner from './components/Owner';
import Services from './components/Services';
import Gallery from './components/Gallery';
import WhyUs from './components/WhyUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export default function App() {
  return (
    <div className="min-h-screen bg-amber-50 text-gray-900 overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Owner />
        <Services />
        <Gallery />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
