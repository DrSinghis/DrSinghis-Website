import React, { useEffect, useState } from 'react';
import {
  Leaf,
  Factory,
  Heart,
  ArrowRight,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShoppingCart,
  Mail,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles.css';

import productImage from '../assets/refit-forte.png';

import stocleanGImage from '../assets/products/stoclean-g.webp';
import manufacturingImage from '../assets/manufacturing-quality.png';
import acticlearImage from '../assets/products/acticlear.webp';
import ayurkamaImage from '../assets/products/ayurkama.webp';
import actiskanImage from '../assets/products/actiskan.webp';
import dynacareTonicImage from '../assets/products/dynacare-tonic.webp';
import femolivDsImage from '../assets/products/femoliv-ds.webp';
import immunoskanImage from '../assets/products/immuno-skan.webp';
import kristoneImage from '../assets/products/kristone.webp';
import relivitImage from '../assets/products/relivit.webp';
import supercountImage from '../assets/products/supercount.webp';
import urifitImage from '../assets/products/urifit.JPG';
import wumacareTonicImage from '../assets/products/wumacare-tonic.JPG';
import zingImage from '../assets/products/zing.JPG';

import kesar from '../assets/Kesar.jpeg';
import ashwagandha from '../assets/Ashwagandha.jpeg';
import sidhMakardhwaj from '../assets/Sidh-Makardhawaj.jpeg';
import kaliMirch from '../assets/Kali-Mirch.jpeg';
import shatavari from '../assets/Satavari.jpeg';
import chandraprabha from '../assets/Chandraprabha-Vati.png';
import lohBhasam from '../assets/Loh-Bhasam.jpeg';
import abhrakBhasam from '../assets/Abhrak-Bhasam.jpeg';
import trivangBhasam from '../assets/Trivang-Bhasam.jpeg';
import bharmi from '../assets/Bharmi.jpeg';
import arjuna from '../assets/Arjuna.jpeg';
import shankhpushpi from '../assets/Shankhpushpi.jpeg';

const WHATSAPP_NUMBER = '918091909991';

const ingredients = [
  { name: 'Kesar', image: kesar },
  { name: 'Ashwagandha', image: ashwagandha },
  { name: 'Sidh Makardhwaj', image: sidhMakardhwaj },
  { name: 'Kali Mirch', image: kaliMirch },
  { name: 'Shatavari', image: shatavari },
  { name: 'Chandraprabha Vati', image: chandraprabha },
  { name: 'Loh Bhasam', image: lohBhasam },
  { name: 'Abhrak Bhasam', image: abhrakBhasam },
  { name: 'Trivang Bhasam', image: trivangBhasam },
  { name: 'Bharmi', image: bharmi },
  { name: 'Arjuna', image: arjuna },
  { name: 'Shankhpushpi', image: shankhpushpi },
];

const featuredProducts = [

  {

    name: 'REFIT FORTE',

    category: 'AYURVEDIC WELLNESS FORMULATION',

    image: productImage,

    search: 'REFIT FORTE',

   description: "Every REFiT FORTE capsule reflects our commitment to thoughtful Ayurvedic preparation, careful attention to detail, and a process where quality is never rushed. Because we believe that good things take time.",

    eyebrow: 'A STEP TOWARDS WELLNESS.',

  },

  {

    name: 'STOCLEAN-G',

    category: 'AYURVEDIC HEALTHCARE FORMULATION',

    image: stocleanGImage,

    search: 'stoclean',

    description:

      "A thoughtfully formulated natural fibre-based laxative designed to support bowel regularity, with a non-habit-forming formulation. A considered approach to digestive wellness for occasional and persistent constipation.",

    eyebrow: 'A STEP TOWARDS WELLNESS.',

  },

];

const homeFeaturedProducts = [
  featuredProducts[0],
  featuredProducts[1]
];

function Home() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentProduct = featuredProducts[activeProduct];

  const whatsappMessage = encodeURIComponent(
    "Hello Dr. Singhi's, I would like to know more about your Ayurvedic products."
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  useEffect(() => {
    if (isPaused) return undefined;

    const interval = window.setInterval(() => {
      setActiveProduct((current) => (current + 1) % featuredProducts.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [isPaused]);

  const showPreviousProduct = () => {
    setActiveProduct(
      (current) =>
        (current - 1 + featuredProducts.length) % featuredProducts.length
    );
  };

  const showNextProduct = () => {
    setActiveProduct((current) => (current + 1) % featuredProducts.length);
  };

  return (
    <main className="home-page premium-home">

      {/* HERO */}
      <section className="home-hero home-hero-with-slideshow premium-hero">
        <div
  className="home-hero-content premium-hero-content"
  key={currentProduct.name}
>
  <div className="premium-eyebrow">
    <span className="premium-eyebrow-line" />
    {currentProduct.eyebrow}
  </div>

  <h1 className="premium-hero-title">
    Discover
    <br />
    <em>{currentProduct.name}</em>
  </h1>

  <p className="home-hero-description">
    {currentProduct.description}
  </p>

  <div className="home-hero-actions">
    <Link
      to={`/products?search=${encodeURIComponent(currentProduct.search)}`}
      className="btn btn-primary"
    >
      Explore {currentProduct.name} <ArrowRight size={18} />
    </Link>

    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-secondary"
    >
      <ShoppingCart size={20} />
      Order Now
    </a>
  </div>

  {/* <div className="premium-hero-note">
    <span className="premium-hero-note-icon">
      <Leaf size={19} />
    </span>
    <span>
      <strong>{currentProduct.category}</strong>
      <small>Explore the Dr. Singhi's product range</small>
    </span>
  </div> */}
</div>

        {/* PRODUCT SLIDESHOW */}
        <div
          className="home-hero-showcase"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
          aria-label="Featured Dr. Singhi's products"
        >
          <div className="home-showcase-topline">
            <span className="home-showcase-dot" />
            <span>Hot Selling Products</span>
          </div>

          <div className="home-showcase-stage">
            <div className="home-showcase-orbit home-showcase-orbit-one" />
            <div className="home-showcase-orbit home-showcase-orbit-two" />
            <div className="home-showcase-glow" />

            <div
              className="home-showcase-product"
              key={currentProduct.name}
            >
              <img
                src={currentProduct.image}
                alt={currentProduct.name}
                className="home-showcase-image"
              />
            </div>

            <span className="home-showcase-floating-leaf home-showcase-leaf-one">
              <Leaf size={24} />
            </span>

            <span className="home-showcase-floating-leaf home-showcase-leaf-two">
              <Leaf size={18} />
            </span>
          </div>

          <div className="home-showcase-info" aria-live="polite">
            <div>
              <p className="home-showcase-category">
                {currentProduct.category}
              </p>
              <h2>{currentProduct.name}</h2>
            </div>

            <Link
              to={`/products?search=${encodeURIComponent(currentProduct.search)}`}
              className="home-showcase-explore"
              aria-label={`Explore ${currentProduct.name}`}
            >
              <ArrowRight size={20} />
            </Link>
          </div>

          <div className="home-showcase-controls">
            <button
              type="button"
              onClick={showPreviousProduct}
              aria-label="Previous product"
              className="home-showcase-arrow"
            >
              <ChevronLeft size={19} />
            </button>

            <div className="home-showcase-indicators" aria-label="Slide position">
              {featuredProducts.map((product, index) => (
                <button
                  type="button"
                  key={product.name}
                  className={`home-showcase-indicator${
                    index === activeProduct ? ' active' : ''
                  }`}
                  onClick={() => setActiveProduct(index)}
                  aria-label={`Show ${product.name}`}
                  aria-current={index === activeProduct ? 'true' : undefined}
                />
              ))}
            </div>

            <span className="home-showcase-count">
              {String(activeProduct + 1).padStart(2, '0')} /{' '}
              {String(featuredProducts.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              onClick={showNextProduct}
              aria-label="Next product"
              className="home-showcase-arrow"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </section>

      {/* BRAND HIGHLIGHTS */}
      <section className="home-highlights premium-highlights">
     <div className="home-highlight">
  <div className="home-highlight-icon">
    <Factory size={22} />
  </div>
  <div>
    <h3>In-house Production</h3>
    <p>Made with care at our own production facility.</p>
  </div>
</div>

<div className="home-highlight">
  <div className="home-highlight-icon">
    <Sparkles size={25} />
  </div>
  <div>
    <h3>A Diverse Product Range</h3>
    <p>Discover the Dr. Singhi's collection.</p>
  </div>
</div>

<div className="home-highlight">
  <div className="home-highlight-icon">
    <Heart size={25} />
  </div>
  <div>
    <h3>Since 1996</h3>
    <p>A journey rooted in Ayurvedic tradition.</p>
  </div>
</div>
      </section>

      {/* BRAND TRUST & MANUFACTURING SECTION */}
<section className="home-brand-experience">

  {/* MAIN BRAND HEADING */}
  <div className="brand-experience-heading">
    <div className="brand-experience-eyebrow">
      <span />
      WE AT DR. SINGHI'S
      <span />
    </div>

    <h2>
     Wellness, Rooted in <em>Trust.</em>
    </h2>

    <p>
      Thoughtfully developed Ayurvedic formulations,
      guided by a legacy of care since 1996.
    </p>
  </div>

  {/* TRUST STATISTICS */}
  <div className="brand-trust-stats">

    <div className="brand-trust-stat">
      <h3>Lakhs+</h3>
      <p>Customers Across World</p>
    </div>

    <div className="brand-trust-divider" />

    <div className="brand-trust-stat">
      <h3>700+</h3>
      <p>Doctors Approved the Formulations</p>
    </div>

    <div className="brand-trust-divider" />

    <div className="brand-trust-stat">
      <h3>Since 1996</h3>
      <p>A Legacy of Ayurvedic Care</p>
    </div>

  </div>

  {/* MANUFACTURING FEATURE */}
  {/* <div className="brand-quality-feature">

    <div className="brand-quality-content">

      <p className="eyebrow">OUR COMMITMENT TO QUALITY</p>

      <h2>
        Made with Care.
        <br />
        <em>Guided by Quality.</em>
      </h2>

      <div className="brand-quality-line" />

      <p>
        At Dr. Singhi's, every formulation is carefully developed,
        manufactured in-house and subjected to consistent quality
        checks at every stage.
      </p>

     <Link
  to="/products"
  className="btn btn-primary"
  onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' })}>
  Explore Our Product Range
  <ArrowRight size={19} />
</Link>

    </div> */}
    {/* MANUFACTURING FEATURE */}
<div className="brand-quality-feature">

  {/* LEFT SIDE — CONTENT */}
  <div className="brand-quality-content manufacturing-content">

    <p className="eyebrow">OUR JOURNEY • SINCE 1996</p>

    <h2>
      Made with Care.
      <br />
      <em>Guided by Quality.</em>
    </h2>

    <div className="brand-quality-line" />

    <p>
      Since 1996, Dr. Singhi's has brought together Ayurvedic
      knowledge and thoughtful formulation. With in-house
      manufacturing across two production units, we are committed
      to consistency, care and quality at every stage.
    </p>

    <div className="manufacturing-stats">
      {/* <div>
        <strong>1996</strong>
        <span>Established</span>
      </div> */}

      <div>
        <strong>02</strong>
        <span>Production Units</span>
      </div>

      <div>
        <strong>30+</strong>
        <span>Products</span>
      </div>
    </div>

    <Link
      to="/products"
      className="btn btn-primary"
      onClick={() =>
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      }
    >
      Explore Our Product Range
      <ArrowRight size={19} />
    </Link>

  </div>

  {/* RIGHT SIDE — MANUFACTURING IMAGE */}
  <div className="brand-quality-image">
    <img
      src={manufacturingImage}
      alt="Dr. Singhi's Ayurvedic medicine manufacturing facility"
    />
  </div>

</div>

</section>

      {/* INGREDIENTS CAROUSEL */}
      <section className="home-ingredients ingredients section-padding">
        <div className="section-heading">
          <p className="eyebrow centered">INSPIRED BY TRADITION</p>
          <h2>
            Key Ingredients, <em>Rooted in Nature</em>
          </h2>
          <p className="section-intro">
            Explore ingredients associated with Ayurvedic traditions.
            Refer to individual product details for formulation information.
          </p>
        </div>

        <div className="ingredient-marquee">
          <div className="ingredient-track">
            {[...ingredients, ...ingredients].map((item, index) => (
              <article
                className="ingredient-card"
                key={`${item.name}-${index}`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading={index < ingredients.length ? 'eager' : 'lazy'}
                />
              </article>
            ))}
          </div>
        </div>

        <p className="home-ingredients-note">
          Ingredient information may vary by product. Please refer to
          individual product details for the applicable formulation.
        </p>
      </section>

      {/* COMPANY HERITAGE
      // <section className="home-about section-padding premium-heritage">
      //   <div className="home-about-content">
      //     <p className="eyebrow">OUR JOURNEY</p>

      //     <h2>
      //       A Legacy of Ayurveda
      //       <br />
      //       <em>Since 1996</em>
      //     </h2>

      //     <p>
      //       Dr. Singhi's brings together an appreciation for Ayurvedic
      //       traditions and a commitment to its product range.
      //     </p>

      //     <p>
      //       Discover our company, our products and the story behind
      //       the Dr. Singhi's name.
      //     </p>

      //     <Link to="/about" className="btn btn-primary">
      //       Discover Our Story <ArrowRight size={18} />
      //     </Link>
      //   </div>

      //   <div className="home-about-stats">
      //     <div className="home-stat-card">
      //       <span className="home-stat-number">1996</span>
      //       <span className="home-stat-label">Established</span>
      //     </div>

      //     <div className="home-stat-card">
      //       <span className="home-stat-number">02</span>
      //       <span className="home-stat-label">Production Units</span>
      //     </div>

      //     <div className="home-stat-card">
      //       <span className="home-stat-number">30+</span>
      //       <span className="home-stat-label">Products in Our Range</span>
      //     </div>
      //   </div>
      // </section> */}

      {/* FINAL ENQUIRY CTA */}
      <section className="home-contact-cta premium-contact-cta">
        <div className="home-contact-content">
          <p className="eyebrow">LET'S CONNECT</p>

          <h2>
            Get to Know
            <br />
            <em>Dr. Singhi's</em>
          </h2>

          <p>
            Have questions about our products? Connect with our team
            for product information and enquiries.
          </p>
          <div className="home-contact-actions-wrapper">

  {/* FIRST ROW — EXPLORE PRODUCTS */}
  <div className="home-contact-primary-action">
    <Link to="/products" className="btn btn-light">
      Explore Products <ArrowRight size={18} />
    </Link>
  </div>

  {/* SECOND ROW — EMAIL + WHATSAPP */}
  <div className="home-contact-actions">

    <a
      href="mailto:info@drsinghis.com"
      className="btn btn-light home-contact-email"
    >
      <Mail size={19} />
      info@drsinghis.com
    </a>

    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-primary home-whatsapp-btn"
    >
      <MessageCircle size={19} />
      Enquire on WhatsApp
    </a>

  </div>
</div>

          {/* <div className="home-contact-actions">
            <Link to="/products" className="btn btn-light">
              Explore Products <ArrowRight size={18} />
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary home-whatsapp-btn"
            >
              <MessageCircle size={19} />
              Enquire on WhatsApp
            </a>
          </div> */}
        </div>
      </section>
    </main>
  );
}

export default Home;