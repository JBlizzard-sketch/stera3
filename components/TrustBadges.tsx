"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Award, CheckCircle, Building2 } from "lucide-react";

export default function TrustBadges() {
  const badges = [
    {
      icon: <Shield size={32} />,
      title: "PPB Licensed",
      description: "Pharmacy & Poisons Board of Kenya",
    },
    {
      icon: <Award size={32} />,
      title: "ISO Certified",
      description: "Quality Management System",
    },
    {
      icon: <CheckCircle size={32} />,
      title: "NHIF Accredited",
      description: "National Hospital Insurance Fund",
    },
    {
      icon: <Building2 size={32} />,
      title: "AAR Approved",
      description: "Insurance Partner Network",
    },
  ];

  return (
    <section className="py-12 bg-steraBgLight">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold text-steraBgDark mb-2">
            Your Trusted Healthcare Partner
          </h2>
          <p className="text-steraGray">
            Licensed, certified, and committed to pharmaceutical excellence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-steraGold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-steraGold">
                {badge.icon}
              </div>
              <h3 className="text-lg font-semibold text-steraBgDark mb-2">
                {badge.title}
              </h3>
              <p className="text-sm text-steraGray">{badge.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-steraGray">
            <strong>Insurance Partners:</strong> NHIF, AAR, Jubilee, CIC, Madison, Britam, APA
          </p>
        </motion.div>
      </div>
    </section>
  );
}
