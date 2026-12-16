"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CategoryData } from "@/lib/servicesData";
import { TextReveal, VIEWPORT_CONFIG } from "@/components/common/MotionPrimitives";





export default function RelatedService({ category }: { category: CategoryData }) {



    return (


        <section className="py-10 sm:py-14 md:py-16 bg-[#0a0a0a] border-t border-white/5 relative z-10">


            <div className="container mx-auto px-4 sm:px-6 md:px-12">


                {/* Centered Modern Header */}
                <div className="flex flex-col items-center text-center mb-10 sm:mb-12 md:mb-14">


                    <div className="inline-flex items-center gap-2 mb-4 sm:mb-5 px-4 py-1.5 sm:py-2 rounded-full backdrop-blur-xl bg-white/5 border border-white/20 shadow-[0_8px_32px_rgba(255,255,255,0.05)] relative overflow-hidden group/badge">
                        <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/20 to-transparent -translate-x-full group-hover/badge:translate-x-full transition-transform duration-1000"></div>
                        <div className="absolute inset-0 bg-linear-to-b from-white/10 to-transparent opacity-50"></div>
                        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D32F2F] relative z-10" />
                        <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-white relative z-10 drop-shadow-md">Explore More</span>
                    </div>


                    <TextReveal as="h2" className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif mb-4 sm:mb-5 leading-tight text-white">
                        Related <span className="text-gray-500 italic">Services</span>
                    </TextReveal>


                    <TextReveal delay={0.12} className="max-w-2xl">
                        <p className="text-sm sm:text-base md:text-lg text-gray-400 leading-relaxed">
                            Discover complimentary disciplines that seamlessly integrate with your {category.title.toLowerCase()} strategy stack to multiply your ROI.
                        </p>
                    </TextReveal>

                </div>



                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 auto-rows-fr">


                    {[
                        { name: "Brand Strategy", href: "/service/branding#brand-strategy-positioning", desc: "Structuring complex brand identity portfolios into cohesive systems." },
                        { name: "Photography & Reel Shoots", href: "/service/content-production#product-photography-videography", desc: "Commercial product photography and cinematic video production." },
                        { name: "UI/UX Design", href: "/service/experience-design#ui-ux-digital-asset-design", desc: "Holistic, customer-centric interface workflows designed for engagement." }

                    ].map((related, idx) => (

                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.6, delay: idx * 0.08 }}
                            className="h-full"
                        >

                            <Link href={related.href} className="group flex flex-col h-full relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white/[0.04] border border-white/10 hover:border-white/25 transition-all duration-300">


                                {/* Fixed-Aspect Image */}
                                <div className="w-full aspect-[16/10] shrink-0 overflow-hidden relative">

                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>

                                    <img
                                        src={`https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=800&auto=format&fit=crop&sig=${idx + 100}`}
                                        alt={related.name}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                                    />

                                    {/* Floating Arrow */}
                                    <div className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center opacity-100 sm:opacity-0 group-hover:opacity-100 sm:group-hover:translate-x-0 sm:-translate-x-2 transition-all duration-300 border border-white/10">
                                        <ArrowUpRight className="w-4 h-4 text-white" />
                                    </div>

                                </div>


                                {/* Content matching top cards */}
                                <div className="p-5 sm:p-6 flex flex-col flex-1">

                                    <h3 className="text-lg sm:text-xl font-bold mb-2 leading-snug text-white group-hover:text-blue-400 transition-colors">{related.name}</h3>

                                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mb-5 flex-1">
                                        {related.desc}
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



                <div className="flex justify-center mt-12">

                    <Link href="/service" className="inline-flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-white hover:text-[#D32F2F] transition-colors group/link">

                        View All Services

                        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover/link:border-[#D32F2F] group-hover/link:bg-[#D32F2F] group-hover/link:text-white transition-all duration-300">
                            <ArrowUpRight className="w-4 h-4" />
                        </div>

                    </Link>

                </div>

            </div>

        </section>


    )


}