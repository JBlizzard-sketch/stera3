/**
 * Stats Component
 * Displays key pharmacy statistics and achievements
 */

"use client";

import React from "react";
import { motion } from "framer-motion";

interface StatProps {
  number: string;
  label: string;
  icon?: React.ReactNode;
  delay?: number;
}

function StatItem({ number, label, icon, delay = 0 }: StatProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="text-center"
    >
      {icon && <div className="flex justify-center mb-3 text-steraGold">{icon}</div>}
      <div className="text-4xl md:text-5xl font-bold text-steraGold mb-2">
        {number}
      </div>
      <div className="text-steraBgDark font-medium">{label}</div>
    </motion.div>
  );
}

export default function Stats() {
  const stats = [
    { number: "10,000+", label: "Happy Customers" },
    { number: "15+", label: "Years of Service" },
    { number: "5,000+", label: "Products Available" },
    { number: "24/7", label: "Customer Support" },
  ];

  return (
    <section className="py-16 bg-steraBgLight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              number={stat.number}
              label={stat.label}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
