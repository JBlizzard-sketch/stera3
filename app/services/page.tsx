/**
 * Services Page
 * Displays pharmacy services with icons and descriptions.
 */

"use client";

import React from "react";
import ServiceCard from "@/components/ServiceCard";
import { motion } from "framer-motion";
import { Stethoscope, Truck, FileText, Syringe, Clock, Heart, Pill, Activity, Users, Package, MessageCircle, BadgeCheck } from "lucide-react";
import Button from "@/components/Button";

export default function ServicesPage() {
  const services = [
    {
      icon: <Stethoscope size={32} />,
      title: "Professional Consultation",
      description: "Get expert advice from our licensed pharmacists on medication usage, drug interactions, side effects, and general health concerns.",
      price: "Free",
    },
    {
      icon: <Truck size={32} />,
      title: "Home Delivery",
      description: "Convenient same-day or next-day delivery service bringing your medications and health products directly to your doorstep.",
      price: "Free for orders over KES 2,000",
    },
    {
      icon: <FileText size={32} />,
      title: "Prescription Management",
      description: "We help you manage prescriptions, provide automatic refill reminders, maintain medication records, and coordinate with your doctor.",
      price: "Free",
    },
    {
      icon: <Syringe size={32} />,
      title: "Vaccination Services",
      description: "Professional immunization services including flu shots, travel vaccines, and routine immunizations administered by trained pharmacists.",
      price: "Starting from KES 500",
    },
    {
      icon: <Clock size={32} />,
      title: "Extended Hours",
      description: "Open Monday-Friday 8AM-8PM, Saturday 9AM-6PM, and Sunday 10AM-4PM. WhatsApp support available 24/7.",
      price: "No extra charge",
    },
    {
      icon: <Heart size={32} />,
      title: "Health Monitoring",
      description: "Complimentary blood pressure checks, blood glucose testing, cholesterol screening, and basic health assessments.",
      price: "Free",
    },
    {
      icon: <Pill size={32} />,
      title: "Medication Therapy Management",
      description: "Comprehensive review of all your medications to optimize therapy, identify issues, and improve health outcomes.",
      price: "KES 1,500 per session",
    },
    {
      icon: <Activity size={32} />,
      title: "Chronic Disease Management",
      description: "Specialized support for diabetes, hypertension, asthma, and other chronic conditions with regular monitoring and counseling.",
      price: "Free with medication purchase",
    },
    {
      icon: <Users size={32} />,
      title: "Patient Education",
      description: "One-on-one or group education sessions on medication use, disease management, and healthy lifestyle practices.",
      price: "Free",
    },
    {
      icon: <Package size={32} />,
      title: "Medical Equipment Sales & Rental",
      description: "Wide range of medical equipment available for purchase or rental including mobility aids, monitors, and therapeutic devices.",
      price: "Varies by product",
    },
    {
      icon: <MessageCircle size={32} />,
      title: "24/7 WhatsApp Support",
      description: "Get quick answers to your health questions, place orders, and receive urgent assistance anytime via WhatsApp.",
      price: "Free",
    },
    {
      icon: <BadgeCheck size={32} />,
      title: "Insurance Processing",
      description: "We work with most major insurance providers to process claims and help you maximize your benefits.",
      price: "Free assistance",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-stera-gradient py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-steraBgDark mb-4">
              Our Services
            </h1>
            <p className="text-lg md:text-xl text-steraGray max-w-3xl mx-auto">
              Comprehensive pharmaceutical services designed to support your health and wellbeing
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                price={service.price}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-steraBgLight py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-steraBgDark mb-4">
              Why Choose STERA Pharmacy?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-steraBgDark mb-3">Licensed Professionals</h3>
              <p className="text-steraGray">
                Our team of experienced and licensed pharmacists is dedicated to providing accurate, safe, and personalized pharmaceutical care.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-steraBgDark mb-3">Quality Assurance</h3>
              <p className="text-steraGray">
                We source all products from reputable manufacturers and maintain strict quality control standards.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-steraBgDark mb-3">Patient-Centered Care</h3>
              <p className="text-steraGray">
                Your health and satisfaction are our top priorities. We take time to understand your needs and provide personalized service.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-steraBgDark mb-3">Convenient Access</h3>
              <p className="text-steraGray">
                With extended hours, home delivery, and multiple contact options, getting your medications has never been easier.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Comparison */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-steraBgDark mb-4">
              Compare Our Service Options
            </h2>
            <p className="text-lg text-steraGray max-w-2xl mx-auto">
              Choose the services that best meet your healthcare needs
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
              <thead className="bg-steraGold text-white">
                <tr>
                  <th className="px-6 py-4 text-left">Service</th>
                  <th className="px-6 py-4 text-left">Features</th>
                  <th className="px-6 py-4 text-left">Pricing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-steraGold/20">
                <tr className="hover:bg-steraBgLight/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-steraBgDark">Home Delivery</td>
                  <td className="px-6 py-4 text-steraGray">Same/next-day delivery, track order, contactless</td>
                  <td className="px-6 py-4 text-steraGold font-medium">Free over KES 2,000</td>
                </tr>
                <tr className="hover:bg-steraBgLight/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-steraBgDark">Vaccination</td>
                  <td className="px-6 py-4 text-steraGray">Flu, travel vaccines, professional administration</td>
                  <td className="px-6 py-4 text-steraGold font-medium">From KES 500</td>
                </tr>
                <tr className="hover:bg-steraBgLight/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-steraBgDark">Health Monitoring</td>
                  <td className="px-6 py-4 text-steraGray">BP, glucose, cholesterol checks</td>
                  <td className="px-6 py-4 text-steraGold font-medium">Free</td>
                </tr>
                <tr className="hover:bg-steraBgLight/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-steraBgDark">Med Therapy Mgmt</td>
                  <td className="px-6 py-4 text-steraGray">Comprehensive medication review & optimization</td>
                  <td className="px-6 py-4 text-steraGold font-medium">KES 1,500/session</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-steraGold">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Experience Better Pharmacy Care?
          </h2>
          <p className="text-white/90 mb-6">
            Visit us today or contact us to learn more about how we can help you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              href="https://wa.me/254XXXXXXXXX?text=Hello%20STERA%20Pharmacy!%20I%27d%20like%20to%20learn%20more%20about%20your%20services."
            >
              Contact Us on WhatsApp
            </Button>
            <Button variant="secondary" href="/contact">
              Visit Contact Page
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
