"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import ViewAllButton from "@/components/ui/ViewAllButton";
import { Books, Floating } from "@/components/ui/EduDecor";
import { articles } from "@/components/news/data";

// Home shows the three latest updates
const posts = articles.slice(0, 3);

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

function PostCard({
  post,
  index,
}: {
  post: (typeof posts)[number];
  index: number;
}) {
  return (
    <motion.div
      {...fadeUp}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className="bg-white rounded-md overflow-hidden border border-zinc-200 flex flex-col transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 bg-white text-[#D92F20] font-heading font-bold text-sm px-4 py-1.5 rounded-full">
          {post.date}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <p className="flex items-center gap-1.5 text-zinc-500 font-sans text-xs">
          <svg
            className="w-3.5 h-3.5 text-[#D92F20]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <circle cx="12" cy="11" r="3" />
          </svg>
          {post.location}
        </p>
        <h3 className="mt-2.5 font-heading font-bold text-lg text-[#202325] leading-snug">
          {post.title}
        </h3>
        <p className="mt-2 text-zinc-600 font-sans text-sm leading-relaxed line-clamp-3 flex-1">
          {post.excerpt}
        </p>
        <div className="mt-4">
          <Button
            label="Read More"
            href={`/news/${post.slug}`}
            variant="primary"
            className="!px-5 !py-2.5 !text-xs"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function News() {
  return (
    <section
      id="news"
      className="relative w-full bg-white py-16 md:py-24 overflow-hidden"
    >
      <Floating
        className="top-16 right-[6%] text-[#0072BC]/10 hidden md:block"
        range={16}
      >
        <Books className="w-24 h-24" />
      </Floating>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-[#D92F20] font-heading font-semibold text-sm md:text-base"
            >
              Latest News &amp; Updates
            </motion.p>
            <motion.h2
              {...fadeUp}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="mt-3 font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-[#202325] tracking-tight"
            >
              What&rsquo;s happening at Fortham
            </motion.h2>
          </div>
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="hidden sm:block"
          >
            <ViewAllButton href="/news" />
          </motion.div>
        </div>

        {/* Static responsive grid with staggered entrance */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <PostCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 sm:hidden">
        <ViewAllButton href="/news" />
      </div>
    </section>
  );
}
