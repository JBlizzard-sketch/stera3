"use client";

import React from "react";
import { ContentBlock } from "@/lib/blog-posts-rich";
import Image from "next/image";
import { AlertCircle, Info, Lightbulb } from "lucide-react";
import { motion } from "framer-motion";
import Button from "./Button";

interface BlogContentProps {
  content: ContentBlock[];
}

export default function BlogContent({ content }: BlogContentProps) {
  const renderBlock = (block: ContentBlock, index: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-steraGray leading-relaxed mb-6"
          >
            {block.content}
          </motion.p>
        );

      case 'heading':
        const headingClass = block.level === 2 
          ? "text-3xl font-bold text-steraBgDark mb-6 mt-10" 
          : "text-2xl font-semibold text-steraBgDark mb-4 mt-8";
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            {React.createElement(`h${block.level}`, { className: headingClass }, block.content)}
          </motion.div>
        );

      case 'image':
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="my-8"
          >
            <div className="relative w-full h-80 rounded-xl overflow-hidden shadow-lg">
              <Image
                src={block.src}
                alt={block.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
            {block.caption && (
              <p className="text-sm text-steraGray text-center mt-3 italic">
                {block.caption}
                {block.credit && ` • ${block.credit}`}
              </p>
            )}
          </motion.div>
        );

      case 'quote':
        return (
          <motion.blockquote
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="border-l-4 border-steraGold bg-steraGold/5 pl-6 py-4 my-8 italic"
          >
            <p className="text-lg text-steraBgDark mb-2">{block.content}</p>
            {block.author && (
              <cite className="text-sm text-steraGray not-italic">
                — {block.author}
              </cite>
            )}
          </motion.blockquote>
        );

      case 'list':
        const ListTag = block.ordered ? 'ol' : 'ul';
        const listClass = block.ordered
          ? "list-decimal list-inside space-y-2 mb-6 ml-4"
          : "list-disc list-inside space-y-2 mb-6 ml-4";
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <ListTag className={listClass}>
              {block.items.map((item, i) => (
                <li key={i} className="text-steraGray leading-relaxed">
                  {item}
                </li>
              ))}
            </ListTag>
          </motion.div>
        );

      case 'callout':
        const variantStyles = {
          info: {
            bg: "bg-blue-50",
            border: "border-blue-200",
            icon: <Info size={24} className="text-blue-600" />,
            title: "text-blue-900",
          },
          warning: {
            bg: "bg-yellow-50",
            border: "border-yellow-200",
            icon: <AlertCircle size={24} className="text-yellow-600" />,
            title: "text-yellow-900",
          },
          tip: {
            bg: "bg-green-50",
            border: "border-green-200",
            icon: <Lightbulb size={24} className="text-green-600" />,
            title: "text-green-900",
          },
        };
        const variant = variantStyles[block.variant];
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={`${variant.bg} border-l-4 ${variant.border} p-6 rounded-r-lg my-8`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">{variant.icon}</div>
              <div>
                <h4 className={`font-semibold ${variant.title} mb-2`}>
                  {block.title}
                </h4>
                <p className="text-steraGray">{block.content}</p>
              </div>
            </div>
          </motion.div>
        );

      case 'cta':
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-stera-gradient p-8 rounded-xl my-8 text-center"
          >
            <p className="text-lg text-steraBgDark mb-4">{block.text}</p>
            <Button variant="primary" href={block.href}>
              {block.buttonText}
            </Button>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="prose prose-lg max-w-none">
      {content.map((block, index) => renderBlock(block, index))}
    </div>
  );
}
