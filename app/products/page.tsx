"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { products, productCategories, ProductCategory, Product } from "@/lib/products";
import ProductGrid from "@/components/ProductGrid";
import TrustBadges from "@/components/TrustBadges";
import { Search } from "lucide-react";

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
    const matchesSearch = searchQuery === "" || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryCount = (category: ProductCategory | 'all') => {
    if (category === 'all') return products.length;
    return products.filter(p => p.category === category).length;
  };

  return (
    <div className="pt-20">
      <section className="bg-stera-gradient py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-steraBgDark mb-4">
              Our Products
            </h1>
            <p className="text-lg md:text-xl text-steraGray max-w-3xl mx-auto mb-8">
              Browse our comprehensive catalog of pharmaceutical products, medical equipment, and wellness essentials
            </p>

            <div className="max-w-md mx-auto relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 rounded-lg border border-steraGray/30 focus:outline-none focus:border-steraGold"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-steraGray" size={20} />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-8 px-4 bg-white sticky top-20 z-10 shadow-md">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-steraGold text-white shadow-glow'
                  : 'bg-steraBgLight text-steraGray hover:bg-steraGold/10'
              }`}
            >
              All Products ({getCategoryCount('all')})
            </button>
            {productCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? 'bg-steraGold text-white shadow-glow'
                    : 'bg-steraBgLight text-steraGray hover:bg-steraGold/10'
                }`}
              >
                {category.name} ({getCategoryCount(category.id)})
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-steraBgLight">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-steraBgDark mb-2">
              {activeCategory === 'all' 
                ? 'All Products' 
                : productCategories.find(c => c.id === activeCategory)?.name}
            </h2>
            <p className="text-steraGray">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            </p>
          </motion.div>

          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-xl text-steraGray mb-4">No products found matching your search.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory('all');
                }}
                className="text-steraGold hover:underline"
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <TrustBadges />

      <section className="bg-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-steraBgDark mb-4">
            Can&apos;t Find What You&apos;re Looking For?
          </h2>
          <p className="text-steraGray mb-6">
            Our pharmacists are here to help. Contact us via WhatsApp or phone for personalized assistance with special orders and product inquiries.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/254XXXXXXXXX?text=Hello%21%20I%27m%20looking%20for%20a%20specific%20product."
              className="inline-block px-6 py-3 bg-steraGold text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-glow"
            >
              WhatsApp Us
            </a>
            <a
              href="/contact"
              className="inline-block px-6 py-3 border-2 border-steraGray text-steraGray rounded-lg font-semibold hover:bg-steraGray hover:text-white transition-all"
            >
              Contact Page
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
