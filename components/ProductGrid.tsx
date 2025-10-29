/**
 * ProductGrid Component
 * Displays a responsive grid of product cards using real product data.
 * 
 * Props:
 * - products: Array of Product objects from lib/products.ts
 */

"use client";

import React from "react";
import { Product } from "@/lib/products";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}
