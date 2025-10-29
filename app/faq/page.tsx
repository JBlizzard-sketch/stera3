/**
 * FAQ Page
 * Frequently Asked Questions about STERA Pharmacy services
 */

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, MessageCircle } from "lucide-react";
import Button from "@/components/Button";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const faqs: FAQItem[] = [
    {
      category: "General",
      question: "What are your operating hours?",
      answer: "STERA Pharmacy is open Monday to Friday from 8:00 AM to 8:00 PM, and Saturdays from 9:00 AM to 6:00 PM. We're closed on Sundays and public holidays. For emergency services, you can contact us via WhatsApp 24/7.",
    },
    {
      category: "General",
      question: "Do you offer home delivery?",
      answer: "Yes! We offer free home delivery for orders over a certain amount within our service area. For orders below the minimum, a small delivery fee applies. Same-day delivery is available for orders placed before 2:00 PM. Contact us via WhatsApp to place your delivery order.",
    },
    {
      category: "General",
      question: "How can I place an order?",
      answer: "You can place orders in three ways: 1) Visit our physical store, 2) Call us directly at our phone number, or 3) Send us a message on WhatsApp (our most popular option). Simply tell us what you need, and we'll confirm availability and pricing.",
    },
    {
      category: "Prescriptions",
      question: "Do I need a prescription for all medications?",
      answer: "Prescription medications require a valid doctor's prescription. However, many over-the-counter medications, vitamins, and health supplements don't require a prescription. If you're unsure, our pharmacists can guide you on what's available without a prescription.",
    },
    {
      category: "Prescriptions",
      question: "Can you fill prescriptions from any doctor?",
      answer: "Yes, we fill prescriptions from any licensed medical practitioner in Kenya. We can also contact your doctor if we have any questions about your prescription to ensure your safety.",
    },
    {
      category: "Prescriptions",
      question: "What if my medication is out of stock?",
      answer: "If a medication is temporarily out of stock, we can usually source it within 24-48 hours. We'll contact you as soon as it arrives. In urgent cases, our pharmacist may recommend a suitable alternative with your doctor's approval.",
    },
    {
      category: "Prescriptions",
      question: "Can I get a refill on my prescription?",
      answer: "Yes, if your prescription allows for refills. Bring your previous prescription container or the prescription itself, and we'll check if refills are authorized. For chronic medications, we can help set up automatic refill reminders.",
    },
    {
      category: "Services",
      question: "Do you provide medication counseling?",
      answer: "Absolutely! Our licensed pharmacists provide free medication counseling for all customers. We'll explain how to take your medications, potential side effects, drug interactions, and answer any questions you may have about your treatment.",
    },
    {
      category: "Services",
      question: "Can you check my blood pressure?",
      answer: "Yes, we offer free blood pressure monitoring services. No appointment needed – just walk in during business hours. We also offer blood glucose testing and can help you track your readings over time.",
    },
    {
      category: "Services",
      question: "Do you offer vaccination services?",
      answer: "Yes, we provide various vaccination services including flu shots, travel vaccines, and routine immunizations. Our trained pharmacists can administer vaccines safely. Call ahead to ensure the specific vaccine you need is in stock.",
    },
    {
      category: "Payments",
      question: "What payment methods do you accept?",
      answer: "We accept multiple payment methods including cash, M-Pesa, bank transfers, debit/credit cards, and mobile money. For delivery orders, you can pay on delivery or in advance via M-Pesa.",
    },
    {
      category: "Payments",
      question: "Do you accept insurance?",
      answer: "Yes, we work with most major insurance providers in Kenya. Bring your insurance card and we'll process your claim. Please note that some insurance companies may require pre-authorization for certain medications.",
    },
    {
      category: "Payments",
      question: "Can I return a medication?",
      answer: "Due to safety regulations, we cannot accept returns on prescription medications once they've left the pharmacy. However, if there was an error on our part, we'll replace the medication at no charge. Unopened, non-prescription items may be returned within 7 days with a receipt.",
    },
    {
      category: "Products",
      question: "Do you stock medical equipment?",
      answer: "Yes, we carry a wide range of medical equipment including blood pressure monitors, glucose meters, thermometers, nebulizers, wheelchairs, crutches, and more. If we don't have a specific item in stock, we can usually order it for you.",
    },
    {
      category: "Products",
      question: "Do you have vitamins and supplements?",
      answer: "Yes, we stock a comprehensive range of vitamins, minerals, and dietary supplements. Our pharmacists can recommend appropriate supplements based on your health needs and help you avoid potentially harmful interactions with your medications.",
    },
    {
      category: "Products",
      question: "Are your products genuine?",
      answer: "Absolutely! All our medications and products are sourced directly from licensed manufacturers and distributors. We maintain strict quality control and proper storage conditions. Every product is verified for authenticity and has proper documentation.",
    },
    {
      category: "Health Advice",
      question: "Can I consult a pharmacist for health advice?",
      answer: "Yes! Our pharmacists are healthcare professionals trained to provide advice on minor ailments, medication use, and general health questions. While we can't diagnose conditions, we can recommend appropriate over-the-counter treatments and advise when you need to see a doctor.",
    },
    {
      category: "Health Advice",
      question: "What should I do if I experience medication side effects?",
      answer: "Contact us immediately if you experience any concerning side effects. Our pharmacists can assess whether the symptoms are normal or require medical attention. For severe reactions (difficulty breathing, severe allergic reactions), seek emergency medical help immediately.",
    },
    {
      category: "Health Advice",
      question: "Can you help with medication management for multiple prescriptions?",
      answer: "Yes, we offer medication therapy management services. We can review all your medications, identify potential interactions, suggest ways to simplify your regimen, and provide pill organizers. This service is especially helpful for seniors or anyone taking multiple medications.",
    },
    {
      category: "Emergency",
      question: "Do you provide emergency services after hours?",
      answer: "While our store has specific operating hours, you can reach us via WhatsApp 24/7 for urgent medication needs. We'll do our best to assist or direct you to the nearest open pharmacy for emergencies.",
    },
  ];

  const categories = ["All", ...Array.from(new Set(faqs.map((faq) => faq.category)))];

  const filteredFAQs = selectedCategory === "All" 
    ? faqs 
    : faqs.filter((faq) => faq.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-stera-gradient py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-steraBgDark mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg md:text-xl text-steraGray max-w-3xl mx-auto">
              Find answers to common questions about our services, medications, and policies
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 px-4 bg-white sticky top-16 z-10 shadow-md">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-steraGold text-white"
                    : "bg-steraBgLight text-steraBgDark hover:bg-steraGold/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-4">
            {filteredFAQs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-steraBgLight/50 transition-colors"
                >
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-steraGold uppercase tracking-wide">
                      {faq.category}
                    </span>
                    <h3 className="text-lg font-semibold text-steraBgDark mt-1">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-steraGold transition-transform flex-shrink-0 ml-4 ${
                      openIndex === index ? "transform rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-4 text-steraGray">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 px-4 bg-steraBgLight">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-steraBgDark mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-steraGray mb-8">
              Our friendly team is here to help. Reach out to us anytime!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
                href="https://wa.me/254XXXXXXXXX?text=Hello%20STERA%20Pharmacy!%20I%20have%20a%20question."
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Chat on WhatsApp
              </Button>
              <Button variant="secondary" href="/contact">
                <Phone className="w-5 h-5 mr-2" />
                Visit Contact Page
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
