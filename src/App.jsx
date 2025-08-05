
import React from 'react';
import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Properties from './components/Properties';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Properties />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
