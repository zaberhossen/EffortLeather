"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/types";

export default function Catalog({ products }: { products: Product[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    document.body.style.overflow = activeIndex === null ? "auto" : "hidden";
  }, [activeIndex]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowLeft" && activeIndex > 0) setActiveIndex((i) => (i === null ? i : i - 1));
      if (e.key === "ArrowRight" && activeIndex < products.length - 1) {
        setActiveIndex((i) => (i === null ? i : i + 1));
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, products.length]);

  const activeProduct = activeIndex !== null ? products[activeIndex] ?? null : null;

  return (
    <section className="catalog" id="catalog">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Product Catalog</span>
          <h2>Our Range of Leather</h2>
          <p>
            Explore a selection of the leather we supply. Images shown are samples of our
            stock — contact us for detailed specifications and availability.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article
              className="product-card"
              key={product.id}
              onClick={() => setActiveIndex(index)}
            >
              <div className="product-media">
                <span className="product-tag">{product.tag}</span>
                <img src={product.image} alt={product.title} loading="lazy" />
              </div>
              <div className="product-body">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div
        className={`modal${activeProduct ? " active" : ""}`}
        id="productModal"
        onClick={(e) => {
          if (e.target === e.currentTarget) setActiveIndex(null);
        }}
      >
        {activeProduct && activeIndex !== null && (
          <div className="modal-content">
            <div className="modal-header">
              <h2>{activeProduct.title}</h2>
              <button
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setActiveIndex(null)}
              >
                &times;
              </button>
            </div>
            <img className="modal-image" src={activeProduct.image} alt={activeProduct.title} loading="lazy" />
            <div className="modal-body">
              <span className="modal-tag">{activeProduct.tag}</span>
              <h3>{activeProduct.title}</h3>
              <p>{activeProduct.description}</p>
            </div>
            <div className="modal-navigation">
              <button
                className="modal-nav-btn"
                aria-label="Previous product"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex(activeIndex - 1)}
              >
                <i className="ri-arrow-left-s-line" aria-hidden="true"></i> Previous
              </button>
              <span className="modal-counter">
                {activeIndex + 1} / {products.length}
              </span>
              <button
                className="modal-nav-btn"
                aria-label="Next product"
                disabled={activeIndex === products.length - 1}
                onClick={() => setActiveIndex(activeIndex + 1)}
              >
                Next <i className="ri-arrow-right-s-line" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
