"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

export default function MasonryGrid({ projects, activeCategory }) {
    const [selectedImage, setSelectedImage] = useState(null);

    const filteredProjects =
        activeCategory === "All"
            ? projects
            : projects.filter((p) => p.category === activeCategory);

    return (
        <>
            <motion.div layout className="columns-2 lg:columns-3 gap-2 sm:gap-3 md:gap-6 space-y-2 sm:space-y-3 md:space-y-6">
                <AnimatePresence mode="popLayout">
                    {filteredProjects.map((project) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={project.id}
                            className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl mb-2 sm:mb-3 md:mb-6"
                            onClick={() => setSelectedImage(project)}
                        >
                            <Image
                                src={project.image}
                                alt={project.title}
                                width={1200}
                                height={800}
                                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 50vw"
                                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                            />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-6">
                                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                    <h3 className="text-white text-sm sm:text-xl font-medium mb-1">{project.title}</h3>
                                    <p className="text-white/70 text-xs sm:text-sm font-light flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                                        {project.productUsed}
                                    </p>
                                </div>
                                {/* Zoom Icon */}
                                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/20 backdrop-blur-md p-1.5 sm:p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                                    <ZoomIn size={16} className="sm:w-[18px] sm:h-[18px]" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 sm:p-4 md:p-8 backdrop-blur-sm"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-3 right-3 sm:top-6 sm:right-6 text-white/70 hover:text-white transition-colors z-10 bg-white/10 p-2 rounded-full backdrop-blur-md"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={20} className="sm:w-6 sm:h-6" />
                        </button>
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col items-center"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Image
                                src={selectedImage.image}
                                alt={selectedImage.title}
                                width={1600}
                                height={1000}
                                sizes="(min-width: 1024px) 80vw, 100vw"
                                className="max-w-full max-h-[68vh] sm:max-h-[75vh] object-contain rounded-lg shadow-2xl"
                            />
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.12, duration: 0.6 }}
                                className="mt-4 sm:mt-6 text-center px-2"
                            >
                                <h2 className="text-white text-lg sm:text-2xl font-serif font-medium mb-2">{selectedImage.title}</h2>
                                <p className="text-white/60 text-sm sm:text-base font-light flex items-center justify-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-accent rounded-full"></span>
                                    {selectedImage.productUsed}
                                </p>
                            </motion.div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
