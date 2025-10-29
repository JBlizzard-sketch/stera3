"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { blogPosts } from "@/lib/blog-posts-rich";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, Clock, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');

  const categories = Array.from(new Set(blogPosts.map(post => post.category)));
  categories.unshift('all');

  const filteredPosts = selectedCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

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
              Health Blog
            </h1>
            <p className="text-lg md:text-xl text-steraGray max-w-3xl mx-auto">
              Expert advice, health tips, and pharmaceutical insights from STERA Pharmacy professionals
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-8 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? 'bg-steraGold text-white shadow-glow'
                    : 'bg-steraBgLight text-steraGray hover:bg-steraGold/10'
                }`}
              >
                {category === 'all' ? 'All Posts' : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.heroImage.src}
                      alt={post.heroImage.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-block bg-steraGold/10 text-steraGold px-3 py-1 rounded-full text-sm font-medium">
                        {post.category}
                      </span>
                      <span className="text-sm text-steraGray">{post.readTime}</span>
                    </div>

                    <h3 className="text-xl font-semibold text-steraBgDark mb-3 group-hover:text-steraGold transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-steraGray mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-3 mb-4">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                        <Image
                          src={post.author.image}
                          alt={post.author.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-steraBgDark text-sm truncate">
                          {post.author.name}
                        </p>
                        <p className="text-xs text-steraGray truncate">{post.author.role}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-steraGray">
                      <Calendar size={14} />
                      <span>
                        {new Date(post.publishedDate).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center text-steraGold font-semibold group-hover:gap-2 transition-all">
                      Read Article
                      <ArrowRight size={18} className="ml-1 group-hover:ml-2 transition-all" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-steraBgLight py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-steraBgDark mb-4">
            Stay Informed About Your Health
          </h2>
          <p className="text-steraGray mb-6">
            Get expert health tips, medication guides, and wellness advice from our licensed pharmacists
          </p>
          <p className="text-sm text-steraGray">
            Contact us via WhatsApp or email to subscribe to our health newsletter
          </p>
        </div>
      </section>
    </div>
  );
}
