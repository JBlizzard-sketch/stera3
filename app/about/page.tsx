"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Award, Shield, Users, Heart, X, GraduationCap, Briefcase, Globe, Mail, Phone as PhoneIcon } from "lucide-react";
import { teamMembers, TeamMember } from "@/lib/team";
import TrustBadges from "@/components/TrustBadges";

export default function AboutPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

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
              About STERA Pharmacy
            </h1>
            <p className="text-lg md:text-xl text-steraGray max-w-3xl mx-auto">
              Your trusted partner in health and wellness since our establishment
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-steraBgDark mb-6 text-center">Our Mission</h2>
            <p className="text-lg text-steraGray text-center">
              At STERA Pharmacy, our mission is to provide exceptional pharmaceutical care and health services
              to our community. We are committed to improving lives by ensuring access to quality medications,
              professional expertise, and compassionate service.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {[
              {
                icon: <Heart size={32} />,
                title: "Patient-Centered Care",
                description: "We put your health and wellbeing at the heart of everything we do.",
              },
              {
                icon: <Shield size={32} />,
                title: "Quality & Safety",
                description: "We maintain the highest standards in pharmaceutical products and services.",
              },
              {
                icon: <Users size={32} />,
                title: "Community Focus",
                description: "We're dedicated to serving and supporting the health of our local community.",
              },
              {
                icon: <Award size={32} />,
                title: "Professional Excellence",
                description: "Our team continuously pursues knowledge and maintains professional certifications.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-md"
              >
                <div className="w-12 h-12 bg-steraGold/10 rounded-full flex items-center justify-center mb-4 text-steraGold">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-steraBgDark mb-2">{value.title}</h3>
                <p className="text-steraGray">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-steraBgDark mb-6 text-center">
              Our Story
            </h2>
            <div className="space-y-4 text-lg text-steraGray">
              <p>
                STERA Pharmacy was founded with a simple yet powerful vision: to make quality healthcare 
                accessible to everyone in our community. Since our establishment over 15 years ago, we&apos;ve 
                grown from a small neighborhood pharmacy to a trusted healthcare partner serving thousands 
                of patients.
              </p>
              <p>
                Our journey has been guided by unwavering commitment to pharmaceutical excellence and 
                compassionate care. We&apos;ve invested in state-of-the-art facilities, continuous professional 
                development for our team, and modern technology to better serve your health needs.
              </p>
              <p>
                Today, STERA Pharmacy stands as a pillar of the community, not just dispensing medications 
                but providing comprehensive health solutions, education, and support that make a real 
                difference in people&apos;s lives.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-steraBgLight py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-steraBgDark mb-4">
              Meet Our Professional Team
            </h2>
            <p className="text-lg text-steraGray max-w-2xl mx-auto">
              Licensed pharmacists and healthcare professionals dedicated to your wellbeing
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group"
                onClick={() => setSelectedMember(member)}
              >
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4">
                    <span className="text-white font-semibold">View Full Profile</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-steraBgDark mb-1 group-hover:text-steraGold transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-steraGold font-medium mb-2">{member.role}</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {member.credentials.slice(0, 2).map((cred, i) => (
                      <span key={i} className="text-xs bg-steraGold/10 text-steraGold px-2 py-1 rounded">
                        {cred}
                      </span>
                    ))}
                  </div>
                  <p className="text-steraGray text-sm line-clamp-3">{member.bio}</p>
                  <p className="text-steraGold font-medium text-sm mt-4">Click to learn more →</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TrustBadges />

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-steraBgDark mb-8">Why Trust STERA Pharmacy?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6">
                <div className="text-4xl font-bold text-steraGold mb-2">15+</div>
                <p className="text-steraGray">Years of Excellence</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-steraGold mb-2">24/7</div>
                <p className="text-steraGray">Emergency Support</p>
              </div>
              <div className="p-6">
                <div className="text-4xl font-bold text-steraGold mb-2">10,000+</div>
                <p className="text-steraGray">Satisfied Customers</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setSelectedMember(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64 md:h-80">
                <Image
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  unoptimized
                />
                <button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-steraGold hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-8">
                <h2 className="text-3xl font-bold text-steraBgDark mb-2">{selectedMember.name}</h2>
                <p className="text-xl text-steraGold font-semibold mb-4">{selectedMember.role}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedMember.credentials.map((cred, i) => (
                    <span key={i} className="bg-steraGold/10 text-steraGold px-3 py-1 rounded-full text-sm font-medium">
                      {cred}
                    </span>
                  ))}
                </div>

                <div className="mb-6">
                  <p className="text-steraGray leading-relaxed">{selectedMember.bio}</p>
                  <p className="text-steraGray italic mt-2">
                    <Briefcase size={16} className="inline mr-2" />
                    {selectedMember.experience}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h3 className="font-semibold text-steraBgDark mb-3 flex items-center gap-2">
                      <GraduationCap size={20} className="text-steraGold" />
                      Education
                    </h3>
                    <ul className="space-y-2">
                      {selectedMember.education.map((edu, i) => (
                        <li key={i} className="text-sm text-steraGray">
                          <p className="font-medium text-steraBgDark">{edu.degree}</p>
                          <p>{edu.institution}</p>
                          <p className="text-xs">{edu.year}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-semibold text-steraBgDark mb-3 flex items-center gap-2">
                      <Award size={20} className="text-steraGold" />
                      Specializations
                    </h3>
                    <ul className="space-y-1">
                      {selectedMember.specializations.map((spec, i) => (
                        <li key={i} className="text-sm text-steraGray flex items-start gap-2">
                          <span className="text-steraGold">•</span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-steraBgDark mb-3">Certifications</h3>
                  <ul className="space-y-1">
                    {selectedMember.certifications.map((cert, i) => (
                      <li key={i} className="text-sm text-steraGray flex items-start gap-2">
                        <span className="text-steraGold">✓</span>
                        {cert}
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedMember.achievements && selectedMember.achievements.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-steraBgDark mb-3">Key Achievements</h3>
                    <ul className="space-y-1">
                      {selectedMember.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-steraGray flex items-start gap-2">
                          <span className="text-steraGold">★</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="font-semibold text-steraBgDark mb-3 flex items-center gap-2">
                    <Globe size={20} className="text-steraGold" />
                    Languages
                  </h3>
                  <p className="text-sm text-steraGray">{selectedMember.languages.join(', ')}</p>
                </div>

                {(selectedMember.email || selectedMember.phone || selectedMember.availability) && (
                  <div className="border-t border-steraGray/20 pt-6">
                    <h3 className="font-semibold text-steraBgDark mb-3">Contact & Availability</h3>
                    {selectedMember.availability && (
                      <p className="text-sm text-steraGray mb-2">
                        <strong>Available:</strong> {selectedMember.availability}
                      </p>
                    )}
                    {selectedMember.email && (
                      <p className="text-sm text-steraGray mb-2 flex items-center gap-2">
                        <Mail size={16} className="text-steraGold" />
                        {selectedMember.email}
                      </p>
                    )}
                    {selectedMember.phone && (
                      <p className="text-sm text-steraGray flex items-center gap-2">
                        <PhoneIcon size={16} className="text-steraGold" />
                        {selectedMember.phone}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
