import React, { useState, useEffect } from 'react';
import './App.css';
import OCRPage from './OCRPage'; // Import OCRPage
import ProductSection from './ProductSection';
import PricingSection from './PricingSection';
import logo from './logo.png';


// SVG Icons (Simplified for React)
import Antigravity from './Antigravity';

const Icons = {
  Menu: () => <span className="material-icons">menu</span>,
  Download: () => <span className="material-icons">download</span>,
  ArrowRight: () => <span className="material-icons">arrow_forward</span>,
  Spark: () => <span className="material-icons">auto_awesome</span>,
  Code: () => <span className="material-icons">code</span>,
  Terminal: () => <span className="material-icons">terminal</span>,
};

function App() {
  const [view, setView] = useState('landing'); // State to manage views

  // Typing Effect Logic
  const fullText = "CeyScript is our agentic development platform, evolving the OCR into the Artificial Intelligence era.";
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index++;
      setTypedText(fullText.slice(0, index));
      if (index === fullText.length) clearInterval(interval);
    }, 30); // Speed of typing
    return () => clearInterval(interval);
  }, [fullText]);

  // View Switching Logic
  if (view === 'ocr') {
    return <OCRPage onBack={() => setView('landing')} />;
  }

  return (
    <div className="antigravity-app">

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-left">
          <div className="logo" onClick={() => setView('landing')}>
            <img src={logo} alt="CeyScript Logo" className="logo-img" />
            CeyScript
          </div>
          <div className="nav-links">
            <a href="#product">Product</a>
            <a href="#pricing">Pricing</a>
            <a href="#resources">Resources</a>
          </div>
        </div>
        <div className="nav-right">
          <button className="download-btn-small">
            <Icons.Download /> Download
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1 className="hero-title">
          Experience liftoff <br />
          <span className="text-gradient">with the next-generation OCR</span>
        </h1>

        <div className="hero-actions">
          <button className="primary-cta" onClick={() => setView('ocr')}>Get Start</button>
          <button className="secondary-cta">Explore use cases</button>
        </div>

        {/* Typing Animation Area */}
        <div className="typing-container">
          <p className="typing-text">
            {typedText}<span className="cursor">|</span>
          </p>
        </div>

        {/* Visual Abstract Elements (Floating Icons) */}
        {/* <div className="floating-icons">
          <div className="icon-badge">merge</div>
          <div className="icon-badge">commit</div>
          <div className="icon-badge">spark</div>
          <div className="icon-badge">deploy</div>
        </div> */}

        <div style={{ width: '100%', height: '400px', position: 'relative' }}>
          <Antigravity
            count={300}
            magnetRadius={6}
            ringRadius={7}
            waveSpeed={0.4}
            waveAmplitude={1}
            particleSize={1.5}
            lerpSpeed={0.05}
            color={'#ffffff'}
            autoAnimate={true}
            particleVariance={1}
          />
        </div>
      </header>

      <ProductSection />



      {/* Pricing Section */}
      <PricingSection />
      {/* Download / Footer CTA */}
      <section className="footer-cta">
        <h2 className="typing-header">
          D o w n l o a d &nbsp; C e y S c r i p t &nbsp;
        </h2>
        <button className="primary-cta large">Download</button>
      </section>

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-links">
          <div className="col">
            <h4>Product</h4>
            <a href="#">Download</a>
            <a href="#">Docs</a>
            <a href="#">Changelog</a>
          </div>
          <div className="col">
            <h4>Resources</h4>
            <a href="#">Blog</a>
            <a href="#">Pricing</a>
            <a href="#">Use Cases</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2025 Sinhala OCR</span>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </footer>

    </div>
  );
}

export default App;