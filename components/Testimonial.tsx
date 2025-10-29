/**
 * Testimonial Component
 * Displays customer testimonials with photo, name, rating, and review
 */

"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface TestimonialProps {
  name: string;
  role?: string;
  image: string;
  rating: number;
  text: string;
  delay?: number;
}

export default function Testimonial({
  name,
  role,
  image,
  rating,
  text,
  delay = 0,
}: TestimonialProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
            unoptimized
          />
        </div>
        <div>
          <h3 className="font-semibold text-steraBgDark text-lg">{name}</h3>
          {role && <p className="text-steraGray text-sm">{role}</p>}
          <div className="flex gap-1 mt-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < rating ? "fill-steraGold text-steraGold" : "text-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-steraBgDark leading-relaxed italic">
        &ldquo;{text}&rdquo;
      </p>
    </motion.div>
  );
}
