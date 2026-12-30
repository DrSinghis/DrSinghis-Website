import React, { useEffect, useMemo, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  MessageCircle,
  Package,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
} from 'lucide-react';

import refitForteImage from '../assets/refit-forte.png';
import acticlearCreamImage from '../assets/products/acticlear-cream.webp';
import acticlearSoapImage from '../assets/products/acticlear-soap.webp';
import acticlearImage from '../assets/products/acticlear.webp';
import actiskanImage from '../assets/products/actiskan.webp';
import ayurkamaImage from '../assets/products/ayurkama.webp';
import dardonilImage from '../assets/products/dardonil.webp';
import dermozinCapImage from '../assets/products/dermozin-cap.webp';
import dermozinOilImage from '../assets/products/dermozin-oil.webp';
import dynacareCapImage from '../assets/products/dynacare-cap.webp';
import dynacareGelImage from '../assets/products/dynacare-gel.JPG';
import dynacareTonicImage from '../assets/products/dynacare-tonic.webp';
import enkuffImage from '../assets/products/enkuff.webp';
import femolivCapImage from '../assets/products/femoliv-cap.webp';
import femolivDsImage from '../assets/products/femoliv-ds.webp';
import femozymeImage from '../assets/products/femozyme.webp';
import immunoskanPlusImage from '../assets/products/immuno-skan-plus.webp';
import immunoskanImage from '../assets/products/immuno-skan.webp';
import kristoneImage from '../assets/products/kristone.webp';
import kufcheImage from '../assets/products/kufche.webp';
import ladooImage from '../assets/products/ladoo.webp';
import nefrotezImage from '../assets/products/nefrotez.webp';
import rassSanjeevniImage from '../assets/products/rass-sanjeevni.JPG';
import relivitImage from '../assets/products/relivit.webp';
import skamazinImage from '../assets/products/skamazin.webp';
import stocleanGImage from '../assets/products/stoclean-g.webp';
import supercountImage from '../assets/products/supercount.webp';
import urifitImage from '../assets/products/urifit.JPG';
import wumacareCapImage from '../assets/products/wumacare-cap.webp';
import wumacareTonicImage from '../assets/products/wumacare-tonic.JPG';
import zepileCapImage from '../assets/products/zepile-cap.webp';
import zingCapImage from '../assets/products/zing-cap.webp';
import zingImage from '../assets/products/zing.JPG';
import zodsafeCapImage from '../assets/products/zodsafe-cap.webp';
import zodsafeOilImage from '../assets/products/zodsafe-oil.webp';
import zodsafeImage from '../assets/products/zodsafe.JPG';
import refitForteImage1 from '../assets/products/acticlear-oil.webp';
import refitForteImage2 from '../assets/refit-forte.png';
import refitForteImage3 from '../assets/refit-forte.png';

const WHATSAPP_NUMBER = '918091909991';

const products = [
  { name: 'Acticlear Hair solution', unit: '100 ml', mrp: 270, dosage: 'Apply daily for better results', description: 'Controls dandruff and hair fall', category: 'Hair & Skin Care', image: acticlearImage },
  { name: 'Acticlear Hair wash', unit: '100 ml', mrp: 270, dosage: 'Use as directed', description: 'Cleans scalp and reduces dandruff', category: 'Hair & Skin Care', image: acticlearImage },
  { name: 'Actcilear Soap', unit: '100 gram', mrp: 126, dosage: 'Use daily', description: 'Daily bathing soap', category: 'Hair & Skin Care', image: acticlearSoapImage },
  { name: 'Acticlear Cream', unit: '30 gram', mrp: 306, dosage: 'Use as directed', description: 'Skin care cream', category: 'Hair & Skin Care', image: acticlearCreamImage },
  { name: 'Ayurkama capsule', unit: '30 cap', mrp: 900, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: ayurkamaImage },
  { name: 'Actiskan capsule', unit: '30 cap', mrp: 720, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: actiskanImage },
  { name: 'Dynacare v wash', unit: '100 ml', mrp: 225, dosage: 'Use as directed', description: 'Intimate hygiene', category: 'Other Products', image: dynacareGelImage },
  { name: 'Dynacare Mom', unit: '', mrp: null, dosage: '', description: '', category: 'Other Products' },
  { name: 'Dynacare syrup', unit: '100 ml', mrp: 81, dosage: 'As directed by physician', description: 'Female cordial syrup', category: 'Syrups & Drops', image: dynacareTonicImage },
  { name: 'Dynacare syrup', unit: '200 ml', mrp: 171, dosage: 'As directed by physician', description: 'Female cordial syrup', category: 'Syrups & Drops', image: dynacareTonicImage },
  { name: 'Dynacare capsule', unit: '30 cap', mrp: 270, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: dynacareCapImage },
  { name: 'Dardonill oil', unit: '60 ml', mrp: 171, dosage: 'Apply as directed', description: 'Massage oil', category: 'Oils & Sprays', image: dardonilImage },
  { name: 'Dermozin 7x oil', unit: '100 ml', mrp: 225, dosage: 'Apply as directed', description: 'Skin care oil', category: 'Hair & Skin Care', image: dermozinOilImage },
  { name: 'Dermozin capsule', unit: '30 cap', mrp: 270, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: dermozinCapImage },
  { name: 'Ennkuff', unit: '100 ml', mrp: 108, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: enkuffImage },
  { name: 'Femoliv capsule', unit: '30 cap', mrp: 270, dosage: 'As directed by physician', description: 'Liver care', category: 'Tablets & Capsules', image: femolivCapImage },
  { name: 'Femoliv ds syrup', unit: '200 ml', mrp: 198, dosage: 'As directed by physician', description: 'Liver care syrup', category: 'Syrups & Drops', image: femolivDsImage },
  { name: 'Femoliv ds syrup', unit: '100 ml', mrp: 99, dosage: 'As directed by physician', description: 'Liver care syrup', category: 'Syrups & Drops', image: femolivDsImage },
  { name: 'Femoliv ds tablet', unit: '60 tab', mrp: 270, dosage: 'As directed by physician', description: 'Liver care tablets', category: 'Tablets & Capsules', image: femolivDsImage },
  { name: 'Femoliv syrup', unit: '100 ml', mrp: 90, dosage: 'As directed by physician', description: 'Liver care syrup', category: 'Syrups & Drops', image: femolivDsImage },
  { name: 'Femoliv syrup', unit: '200 ml', mrp: 144, dosage: 'As directed by physician', description: 'Liver care syrup', category: 'Syrups & Drops', image: femolivDsImage },
  { name: 'Femozyme tablet', unit: '60 tab', mrp: 180, dosage: 'As directed by physician', description: 'Enzyme tablets', category: 'Tablets & Capsules', image: femozymeImage },
  { name: 'Femozyme syrup', unit: '100 ml', mrp: 90, dosage: 'As directed by physician', description: 'Enzyme syrup', category: 'Syrups & Drops', image: femozymeImage },
  { name: 'Femozyme syrup', unit: '200 ml', mrp: 171, dosage: 'As directed by physician', description: 'Enzyme syrup', category: 'Syrups & Drops', image: femozymeImage },
  { name: 'Immunoskan syrup', unit: '200 ml', mrp: 180, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: immunoskanImage },
  { name: 'Immunoskan capsule', unit: '10 strip', mrp: 180, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: immunoskanPlusImage },
  { name: 'kristone syrup', unit: '100 ml', mrp: 81, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: kristoneImage },
  { name: 'Kristone syrup', unit: '200 ml', mrp: 171, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: kristoneImage },
  { name: 'Kristone capsule', unit: '30 cap', mrp: 270, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: kristoneImage },
  { name: 'Kufche', unit: '100 ml', mrp: 108, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: kufcheImage },
  { name: 'Ladodrops', unit: '30 ml', mrp: 81, dosage: 'As directed by physician', description: 'Drops', category: 'Syrups & Drops', image: ladooImage },
  { name: 'Nefrotez syrup', unit: '100ml', mrp: 81, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: nefrotezImage },
  { name: 'Nefortez syrup', unit: '200 ml', mrp: 171, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: nefrotezImage },
  { name: 'Rasssanjeevni syrup', unit: '100ml', mrp: 99, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: rassSanjeevniImage },
  { name: 'Rasssanjeevni syrup', unit: '200 ml', mrp: 180, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: rassSanjeevniImage },
  { name: 'Relivit capsule', unit: '10 strip', mrp: 153, dosage: 'As directed by physician', description: 'Multivitamin capsule', category: 'Tablets & Capsules', image: relivitImage },
  { name: 'Relivit syrup', unit: '100 ml', mrp: 81, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: relivitImage },
  { name: 'Relivit syrup', unit: '200 ml', mrp: 171, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: relivitImage },
  { name: 'Stoclean g', unit: '80 grams', mrp: 154, dosage: 'As directed by physician', description: 'Product for constipation', category: 'Other Products', image: stocleanGImage },
  { name: 'Skamazin syrup', unit: '100 ml', mrp: 81, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: skamazinImage },
  { name: 'Skamazin syrup', unit: '200 ml', mrp: 171, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: skamazinImage },
  { name: 'Supercount capsule', unit: '30 cap', mrp: 720, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: supercountImage },
  { name: 'Urifit syrup', unit: '100 ml', mrp: 99, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: urifitImage },
  { name: 'Urifit syrup', unit: '200 ml', mrp: 180, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: urifitImage },
  { name: 'Wumacare capsule', unit: '30 cap', mrp: 990, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: wumacareCapImage },
  { name: 'Wumacare syrup', unit: '200 ml', mrp: 180, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: wumacareTonicImage },
  { name: 'Zing syrup', unit: '100 ml', mrp: 81, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: zingImage },
  { name: 'Zing syrup', unit: '200 ml', mrp: 171, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: zingImage },
  { name: 'zing capsule', unit: '10 strip', mrp: 153, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: zingCapImage },
  { name: 'Zing capsule', unit: '30 cap', mrp: 350, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: zingCapImage },
  { name: 'Zodsafe spray', unit: '50 ml', mrp: 180, dosage: 'Apply as directed', description: 'Spray', category: 'Oils & Sprays', image: zodsafeImage },
  { name: 'Zodsafe oil', unit: '50 ml', mrp: 144, dosage: 'Apply as directed', description: 'Oil', category: 'Oils & Sprays', image: zodsafeOilImage },
  { name: 'Zodsafe syrup', unit: '100 ml', mrp: 99, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: zodsafeImage },
  { name: 'Zodsale syrup', unit: '200 ml', mrp: 180, dosage: 'As directed by physician', description: 'Ayurvedic syrup', category: 'Syrups & Drops', image: zodsafeImage },
  { name: 'Zodsafe capsule', unit: '10 strip', mrp: 180, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: zodsafeCapImage },
  { name: 'Zodsafe capsule', unit: '30 cap', mrp: 270, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: zodsafeCapImage },
  { name: 'Zepile capsule', unit: '30 cap', mrp: 270, dosage: 'As directed by physician', description: 'Ayurvedic capsule', category: 'Tablets & Capsules', image: zepileCapImage },
  {name: 'REFIT FORTE',unit: '30 cap',mrp: 1499,dosage: 'As directed by physician',description: 'Ayurvedic wellness product',category: 'Other Products',images: [refitForteImage1,refitForteImage2,refitForteImage3,],
},
];

const categories = [
  'All Products',
  'Tablets & Capsules',
  'Syrups & Drops',
  'Hair & Skin Care',
  'Oils & Sprays',
  'Other Products',
];

function ProductImage({ images = [], name }) {
  const validImages = images.filter(Boolean);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const touchStartX = useRef(null);

  const totalImages = validImages.length;
  const hasMultipleImages = totalImages > 1;

  const nextImage = () => {
    if (!hasMultipleImages) return;

    setActiveIndex((current) => (current + 1) % totalImages);
  };

  const previousImage = () => {
    if (!hasMultipleImages) return;

    setActiveIndex(
      (current) => (current - 1 + totalImages) % totalImages
    );
  };

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const difference =
      touchStartX.current - event.changedTouches[0].clientX;

    if (Math.abs(difference) > 45) {
      if (difference > 0) nextImage();
      else previousImage();
    }

    touchStartX.current = null;
  };

  useEffect(() => {
    if (!isZoomed) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsZoomed(false);
      if (event.key === 'ArrowRight') nextImage();
      if (event.key === 'ArrowLeft') previousImage();
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isZoomed, totalImages]);

  if (!totalImages) {
    return (
      <div className="catalogue-demo-image">
        <Package size={42} />
        <span>{name}</span>
      </div>
    );
  }

  return (
    <>
      <div
        className="product-gallery catalogue-demo-image catalogue-real-image"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <button
          type="button"
          className="product-gallery-main"
          onClick={() => setIsZoomed(true)}
          aria-label={`Zoom image of ${name}`}
        >
          <img
            src={validImages[activeIndex]}
            alt={`${name} - Image ${activeIndex + 1}`}
            loading="lazy"
            decoding="async"
          />

          <span className="product-zoom-hint">
            <ZoomIn size={15} />
          </span>
        </button>

        {hasMultipleImages && (
          <>
            <button
              type="button"
              className="product-gallery-arrow product-gallery-prev"
              onClick={previousImage}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="product-gallery-arrow product-gallery-next"
              onClick={nextImage}
              aria-label="Next image"
            >
              <ChevronRight size={20} />
            </button>

            <div className="product-gallery-dots">
              {validImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={index === activeIndex ? 'active' : ''}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {isZoomed &&
        createPortal(
          <div
            className="product-lightbox"
            onClick={() => setIsZoomed(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="product-lightbox-close"
              onClick={() => setIsZoomed(false)}
              aria-label="Close image"
            >
              <X size={26} />
            </button>

            {hasMultipleImages && (
              <button
                type="button"
                className="product-lightbox-arrow product-lightbox-prev"
                onClick={(event) => {
                  event.stopPropagation();
                  previousImage();
                }}
                aria-label="Previous image"
              >
                <ChevronLeft size={30} />
              </button>
            )}

            <img
              src={validImages[activeIndex]}
              alt={`${name} - Image ${activeIndex + 1}`}
              onClick={(event) => event.stopPropagation()}
            />

            {hasMultipleImages && (
              <button
                type="button"
                className="product-lightbox-arrow product-lightbox-next"
                onClick={(event) => {
                  event.stopPropagation();
                  nextImage();
                }}
                aria-label="Next image"
              >
                <ChevronRight size={30} />
              </button>
            )}

            <span className="product-lightbox-count">
              {activeIndex + 1} / {totalImages}
            </span>
          </div>,
          document.body
        )}
    </>
  );
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('All Products');
  const [searchTerm, setSearchTerm] = useState(
    () => searchParams.get('search') || ''
  );

  useEffect(() => {
    setSearchTerm(searchParams.get('search') || '');
  }, [searchParams]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);

    const nextParams = new URLSearchParams(searchParams);

    if (value.trim()) {
      nextParams.set('search', value);
    } else {
      nextParams.delete('search');
    }

   setSearchParams(nextParams, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All Products' ||
        product.category === activeCategory;

      const searchableText =
        `${product.name} ${product.category} ${product.description} ${product.unit}`
          .toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [activeCategory, searchTerm]);

  const makeWhatsAppLink = (product) => {
    const packSize = product.unit ? ` (${product.unit})` : '';

    const message =
      `Hello Dr. Singhi's, I would like to enquire about ` +
      `${product.name}${packSize}. Please confirm availability and product details.`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const clearFilters = () => {
    setSearchTerm('');
    setActiveCategory('All Products');
    setSearchParams({}, { replace: true });
  };

  return (
    <main className="products-page section">
      <section className="catalogue-heading">
        <p className="eyebrow centered">EXPLORE OUR RANGE</p>
        <h1>
          Our <em>Products</em>
        </h1>
        <p className="section-intro">
          Explore the Dr. Singhi's product range. Search by name or choose a
          category to find a product.
        </p>
      </section>

      <section className="catalogue-controls" aria-label="Product filters">
        <label className="catalogue-search">
          <Search size={19} aria-hidden="true" />
          <input
            type="search"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(event) => handleSearchChange(event.target.value)}
            aria-label="Search products"
          />
        </label>

        <div className="catalogue-categories" aria-label="Filter by category">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`category-chip${
                activeCategory === category ? ' active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <div className="catalogue-results-line">
        <span>
          <Package size={17} />
          {filteredProducts.length} product listings
        </span>
        <span>Browse our product range</span>
      </div>

      {filteredProducts.length > 0 ? (
        <section className="catalogue-grid" aria-label="Products">
          {filteredProducts.map((product, index) => (
            <article
              className="catalogue-card"
              key={`${product.name}-${product.unit}-${index}`}
            >
             <ProductImage
  images={product.images || (product.image ? [product.image] : [])}
  name={product.name}
/>

              <div className="catalogue-card-content">
                <span className="catalogue-card-category">
                  {product.category}
                </span>

                <h2>{product.name}</h2>

                {product.unit && (
                  <p className="catalogue-pack-size">
                    Pack size: {product.unit}
                  </p>
                )}

                {product.description && <p>{product.description}</p>}

                {product.dosage && (
                  <p className="catalogue-dosage">
                    <strong>Listed dosage:</strong> {product.dosage}
                  </p>
                )}

                {product.mrp !== null && product.mrp !== undefined ? (
                  <p className="catalogue-price-note">MRP: ₹{product.mrp}</p>
                ) : (
                  <p className="catalogue-price-note">
                    Price/details to be confirmed
                  </p>
                )}

                <a
                  className="catalogue-enquire"
                  href={makeWhatsAppLink(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={17} />
                  Enquire on WhatsApp
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="catalogue-empty">
          <Search size={28} />
          <h2>No products found</h2>
          <p>
            Try another search term or choose a different category.
          </p>
          <button
            type="button"
            className="category-chip active"
            onClick={clearFilters}
          >
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}