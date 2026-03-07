"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MasonryGrid from "@/components/gallery/MasonryGrid";
import { projectsData, categories } from "@/lib/projectsData";



export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    return (
        <main className="min-h-screen pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 dark:bg-[#0a0a0a]">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 md:py-12 text-center">
                <motion.h1
                    className="text-3xl sm:text-5xl md:text-7xl font-serif font-medium text-foreground tracking-tight leading-tight mb-4 sm:mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Transformations
                </motion.h1>
                <motion.p
                    className="text-sm sm:text-lg md:text-xl text-foreground/60 max-w-xl md:max-w-2xl mx-auto font-light"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.12 }}
                >
                    Real homes and spaces, elevated by Goals Floors. Explore our gallery of completed architectural installations.
                </motion.p>
            </section>

            {/* Filter Tabs */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12 z-40 py-3 sm:py-4 bg-background/80 backdrop-blur-md dark:bg-[#0a0a0a]/80 rounded-xl sm:rounded-2xl">
                <div className="flex items-center justify-start md:justify-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`relative px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${activeCategory === category
                                ? "text-white dark:text-black"
                                : "text-foreground/70 hover:text-foreground hover:bg-black/5 dark:hover:bg-white/10"
                                }`}
                        >
                            {activeCategory === category && (
                                <motion.div
                                    layoutId="activeFilter"
                                    className="absolute inset-0 bg-black dark:bg-white rounded-full -z-10"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">
                                {category}
                            </span>
                        </button>
                    ))}
                </div>
            </section>

            {/* Gallery */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6">
                <MasonryGrid projects={projectsData} activeCategory={activeCategory} />
            </section>
        </main>
    );
}
