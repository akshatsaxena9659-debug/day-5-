import { useEffect, useState } from "react";
import CardData from "../sampleData/cardData";
import Card from "../components/molecule/card";

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Showcase Section */}
            <section className="container hero-showcase">
                <div className="hero-layout">
                    <div className="hero-copy">
                        <span className="hero-badge">Sustainable Forestry</span>
                        <h1>Exquisite Woods Crafted For Generations</h1>
                        <p>
                            Discover our catalog of premium, sustainably harvested wood species. From robust structural timbers to elegant finishing grains, we supply materials that elevate your craftsmanship.
                        </p>
                        <div className="hero-actions">
                            <a href="/woods" className="hero-btn primary">Explore Ledger</a>
                            <a href="/about" className="hero-btn secondary">Our Mission</a>
                        </div>
                        <ul className="hero-highlights">
                            <li>✓ 100% Certified Eco-Source</li>
                            <li>✓ Kiln-Dried & Stabilized</li>
                            <li>✓ Hand-Selected Quality</li>
                        </ul>
                    </div>

                    <div className="hero-visual">
                        <img 
                            src="https://images.unsplash.com/photo-1540206395-68808572332f?w=800" 
                            alt="Premium Timber" 
                        />
                        <div className="hero-preview-card">
                            <p>Featured Material</p>
                            <h3>Premium Red Woods</h3>
                            <span>In Stock • Ready to Ship</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Woods Section */}
            <section className="container">
                <div className="section-heading">
                    <div>
                        <span className="section-label">Inventory Preview</span>
                        <h2>Featured Timber Species</h2>
                    </div>
                    <p>
                        Select from our most popular wood types, optimized for structural integrity and aesthetic perfection.
                    </p>
                </div>

                <div className="cards-grid">
                    {CardData.slice(0, 3).map((item, index) => (
                        <Card key={`${item.id}-${index}`} item={item} />
                    ))}
                </div>
            </section>

            {/* Description & Branding Section */}
            <section className="container">
                <div className="home-description">
                    <div className="home-title">
                        <img 
                            src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=200" 
                            alt="Forestry logo" 
                            className="home-logo" 
                        />
                        <div>
                            <h1>Mywoods Timber Co.</h1>
                            <p style={{ margin: 0 }}>Est. 1998 • Crafting Excellence</p>
                        </div>
                    </div>
                    <p>
                        At Mywoods, we believe that every project deserves the finest foundation. We bridge the gap between ecological forestry and high-end design, delivering timber of unparalleled stability, density, and color richness. Whether you're building custom furniture or architectural structures, our woods speak for themselves.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default Home;