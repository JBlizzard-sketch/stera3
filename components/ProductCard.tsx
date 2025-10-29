"use client";

import React from "react";
import { Product } from "@/lib/products";
import Image from "next/image";
import Button from "./Button";
import { motion } from "framer-motion";
import { ShoppingCart, AlertCircle, CheckCircle, Clock } from "lucide-react";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const getAvailabilityBadge = () => {
    switch (product.availability) {
      case 'in-stock':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
            <CheckCircle size={16} />
            In Stock
          </span>
        );
      case 'low-stock':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 text-yellow-800 text-sm font-medium rounded-full">
            <Clock size={16} />
            Low Stock
          </span>
        );
      case 'out-of-stock':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 text-sm font-medium rounded-full">
            <AlertCircle size={16} />
            Out of Stock
          </span>
        );
      case 'prescription-required':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
            <AlertCircle size={16} />
            Prescription Required
          </span>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col"
    >
      <div className="relative w-full h-48">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {product.featured && (
          <div className="absolute top-2 right-2 bg-steraGold text-white px-3 py-1 rounded-full text-sm font-semibold">
            Featured
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-3">
          {getAvailabilityBadge()}
          {product.requiresPrescription && (
            <span className="ml-2 inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-800 text-sm font-medium rounded-full">
              <AlertCircle size={16} />
              Rx
            </span>
          )}
        </div>

        <h3 className="text-xl font-semibold text-steraBgDark mb-2">
          {product.name}
        </h3>

        {product.dosage && (
          <p className="text-sm text-steraGray mb-1">
            {product.dosage} {product.format && `• ${product.format}`}
          </p>
        )}

        {product.manufacturer && (
          <p className="text-sm text-steraGray mb-3">
            By {product.manufacturer}
          </p>
        )}

        <p className="text-steraGray mb-4 flex-grow line-clamp-3">
          {product.description}
        </p>

        <div className="mt-auto">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <span className="text-2xl font-bold text-steraGold">
                {product.currency} {product.price.toLocaleString()}
              </span>
              {product.packSize && (
                <span className="text-sm text-steraGray ml-2">
                  / {product.packSize}
                </span>
              )}
            </div>
          </div>

          <Button
            variant="primary"
            className="w-full"
            href="https://wa.me/254XXXXXXXXX?text=Hello%20STERA%20Pharmacy!%20I%27m%20interested%20in%20this%20product"
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingCart size={18} />
              Order on WhatsApp
            </span>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
