import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Trust from './components/Trust';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import ServicesPage from './pages/ServicesPage';

type PageType = 'home' | 'services' | 'portfolio' | 'about';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const handlePageChange = (page: string) => {
    setCurrentPage(page as PageType);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onPageChange={handlePageChange} />

      {currentPage === 'home' && (
        <>
          <Hero onExploreClick={handlePageChange} />
          <Services />
          <Gallery />
          <Trust />
          <WhyChooseUs />
          <Contact />
        </>
      )}

      {currentPage === 'services' && <ServicesPage />}

      {currentPage === 'portfolio' && <Portfolio />}

      {currentPage === 'about' && <About />}

      <Footer />
    </div>
  );
}

export default App;
