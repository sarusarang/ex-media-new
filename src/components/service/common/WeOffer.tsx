"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { CategoryData, SubCategoryData } from "@/lib/servicesData";
import { TextReveal, VIEWPORT_CONFIG } from "@/components/common/MotionPrimitives";




export default function WeOffer({ category }: { category: CategoryData }) {





    return (


        <section className="py-10 sm:py-14 md:py-16 container mx-auto px-4 sm:px-6 md:px-12">


            {/* Section Header */}
            <div className="flex flex-col items-center text-center mb-10 sm:mb-14 md:mb-16">

                <div className="inline-flex items-center gap-2 mb-4 sm:mb-5 px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-xl bg-white/5 border border-white/20 shadow-[0_8px_32px_rgba(255,255,255,0.05)] relative overflow-hidden group/badge">
                    {/* Interactive Shine Effect */}
                    <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover/badge:translate-x-full transition-transform duration-1000"></div>
                    <div className="absolute inset-0 bg-linear-to-b from-white/10 to-transparent opacity-50"></div>
                    <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D32F2F] relative z-10" />
                    <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-white relative z-10 drop-shadow-md">Premium Capabilities</span>
                </div>

                <TextReveal as="h2" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-4 sm:mb-5 leading-tight">
                    {category.title} Services <span className="text-gray-500 italic">We Offer</span>
                </TextReveal>

                <TextReveal delay={0.12} className="max-w-2xl">
                    <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed">
                        We pride ourselves on delivering end-to-end {category.title.toLowerCase()} solutions that not only meet industry standards but completely redefine them.
                    </p>
                </TextReveal>

            </div>



            {/* Sub-Services Grid as Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 auto-rows-fr">


                {category.subServices.map((sub: SubCategoryData, idx: number) => (


                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.6, delay: idx * 0.08 }}
                        className="h-full"
                    >


                        <Link href={`/service/${category.slug}#${sub.slug}`} className="group flex flex-col h-full relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white/[0.04] border border-white/10 hover:border-white/25 transition-all duration-300">


                            {/* Native 800x608 Aspect Image (Uncropped) */}
                            <div className="w-full aspect-[800/608] shrink-0 overflow-hidden relative bg-[#0c0c0c]">


                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>

                                <img
                                    src={sub.image}
                                    alt={sub.name}
                                    loading="lazy"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                                />

                                {/* Floating Arrow */}
                                <div className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center opacity-100 sm:opacity-0 group-hover:opacity-100 sm:group-hover:translate-x-0 sm:-translate-x-2 transition-all duration-300 border border-white/10">
                                    <ArrowUpRight className="w-4 h-4 text-white" />
                                </div>

                            </div>


                            {/* Content */}
                            <div className="p-4 sm:p-5 flex flex-col flex-1">

                                <h3 className="text-base sm:text-lg font-bold mb-1.5 leading-snug text-white group-hover:text-blue-400 transition-colors">{sub.name}</h3>

                                <p className="text-gray-400 text-xs sm:text-[13px] leading-relaxed mb-4 flex-1">
                                    Comprehensive and strategically engineered {sub.name.toLowerCase()} solutions tailored precisely to elevate your operations to the next frontier of growth.
                                </p>

                                <span className="mt-auto pt-3 border-t border-white/[0.06] text-[11px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-white transition-colors flex items-center justify-between gap-2">
                                    <span>Explore Service</span>
                                    <span className="w-5 h-px bg-gray-600 group-hover:w-8 group-hover:bg-white transition-all duration-300"></span>
                                </span>

                            </div>

                        </Link>

                    </motion.div>

                ))}

            </div>


        </section>

    );

}

