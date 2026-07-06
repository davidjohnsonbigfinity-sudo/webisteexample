import Navigation from '../sections/Navigation';
import Hero from '../sections/Hero';
import Manifesto from '../sections/Manifesto';
import Chapters from '../sections/Chapters';
import Sessions from '../sections/Sessions';
import About from '../sections/About';
import Testimonials from '../sections/Testimonials';
import Footer from '../sections/Footer';

export default function Home() {
  return (
    <>
      <Navigation />
      <Hero />
      <Manifesto />
      <Chapters />
      <Sessions />
      <About />
      <Testimonials />
      <Footer />
    </>
  );
}
