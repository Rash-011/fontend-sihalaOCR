import React, { useState, useEffect, useRef } from 'react';
import './ProductSection.css';

const ProductSection = () => {
    const [typedText, setTypedText] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);
    const fullText = "CeyScript is our intelligent text recognition platform, designed to accurately extract Sinhala text from images with speed and simplicity.";

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 } // Start when 30% of the section is visible
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (isVisible) {
            let index = 0;
            const interval = setInterval(() => {
                index++;
                setTypedText(fullText.slice(0, index));
                if (index === fullText.length) clearInterval(interval);
            }, 30); // Typing speed
            return () => clearInterval(interval);
        }
    }, [isVisible]);

    const cards = [
        {
            title: "An Intelligent OCR Core",
            description: "Our Sinhala OCR platform provides accurate text recognition, real-time image processing, and a context-aware extraction engine optimized for Sinhala characters."
        },
        {
            title: "Higher-Level Processing",
            description: "A simplified, task-focused approach to text extraction that presents clear results and visual previews, helping users easily verify OCR accuracy."
        },
        {
            title: "One Seamless OCR Experience",
            description: "Upload images, extract Sinhala text, and manage results effortlessly from one central interface."
        }
    ];

    return (
        <section className="product-section" id="product" ref={sectionRef}>
            <div className="product-overlay"></div>
            <div className="product-content">
                <div className="product-intro">
                    <h2 className="typing-description">{typedText}<span className="cursor">|</span></h2>
                </div>

                <div className="product-grid">
                    {cards.map((card, index) => (
                        <div key={index} className="product-card liquid-glass">
                            <h3>{card.title}</h3>
                            <p>{card.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductSection;
