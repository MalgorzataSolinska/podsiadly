import Header from './components/Header';
import Hero from './components/Hero';
import RecentProjects from './components/RecentProjects';
import Footer from './components/Footer';
import Contact from './components/Contact';
import AboutUs from './components/AboutUs';
import Offer from './components/Offer';

export default function App() {
  return (
    <div className="font-body bg-bg-light scroll-smooth">
      <Header />
      <Hero />
      <AboutUs />
      <Offer/>
      <RecentProjects />
      <Contact />
      <Footer />
      
    </div>
  );
}
