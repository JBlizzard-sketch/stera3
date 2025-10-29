import React from "react";
import { blogPosts } from "@/lib/blog-posts-rich";
import Link from "next/link";
import Image from "next/image";
import BlogContent from "@/components/BlogContent";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-steraBgDark mb-4">Post Not Found</h1>
          <Link href="/blog" className="text-steraGold hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="bg-stera-gradient py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center text-steraGold hover:underline mb-6"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Blog
          </Link>

          <div className="flex items-center gap-4 text-steraGray mb-4 flex-wrap">
            <span className="inline-flex items-center gap-2">
              <Calendar size={16} />
              {new Date(post.publishedDate).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={16} />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-2 bg-steraGold/10 text-steraGold px-3 py-1 rounded-full">
              {post.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-steraBgDark mb-6">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 mb-6">
            <div className="relative w-12 h-12 rounded-full overflow-hidden">
              <Image
                src={post.author.image}
                alt={post.author.name}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
            <div>
              <p className="font-semibold text-steraBgDark">{post.author.name}</p>
              <p className="text-sm text-steraGray">
                {post.author.role} {post.author.credentials && `• ${post.author.credentials}`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative w-full h-96 rounded-xl overflow-hidden shadow-xl mb-8">
            <Image
              src={post.heroImage.src}
              alt={post.heroImage.alt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
          </div>
          {post.heroImage.caption && (
            <p className="text-sm text-steraGray text-center mb-8 italic">
              {post.heroImage.caption}
            </p>
          )}
        </div>
      </section>

      <article className="py-8 px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <BlogContent content={post.content} />

          {post.tags && post.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-steraGray/20">
              <p className="text-sm font-semibold text-steraBgDark mb-3">Tags:</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-steraBgLight text-steraGray rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <section className="bg-steraBgLight py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-steraBgDark mb-4">
            Read More Health Tips
          </h2>
          <Link
            href="/blog"
            className="inline-block px-6 py-3 bg-steraGold text-white rounded-lg font-semibold hover:bg-opacity-90 transition-all shadow-glow"
          >
            View All Articles
          </Link>
        </div>
      </section>
    </div>
  );
}
