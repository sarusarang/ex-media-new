"use client";

import { motion } from "framer-motion";
import { CategoryData, ProcessStep } from "@/lib/servicesData";
import { TextReveal, VIEWPORT_CONFIG } from "@/components/common/MotionPrimitives";

export default function Process({ category }: { category: CategoryData }) {
    // If no custom process defined, fall back to default process structure
    const processSteps = category.process || [
        {
            step: "01",
            title: "Discovery & Strategy",
            desc: `We begin by reverse-engineering your goals. Immersing ourselves in your industry, audience, and ${category.title.toLowerCase()} objectives allows us to craft a blueprint optimized for dominance.`,
            image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop"
        },
        {
            step: "02",
            title: "Design & Architecture",
            desc: "Moving from concept to architecture, our elite designers and engineers build robust, scalable frameworks. Every pixel and line of code is scrutinized to ensure it aligns perfectly with the strategic vision.",
            image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=1000&auto=format&fit=crop"
        },
        {
            step: "03",
            title: "Execution & Evolution",
            desc: "Launch is only the beginning. We deploy with precision and continuously monitor data to refine, optimize, and scale the results exponentially.",
            image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1000&auto=format&fit=crop"
        }
    ];

    return (
        <section className="bg-white text-black py-12 sm:py-16 md:py-20 rounded-[2rem] sm:rounded-[3rem] md:rounded-[4rem] mx-2 sm:mx-4 md:mx-6 mb-10 md:mb-14 relative overflow-hidden">
            
            {/* Subtle light mesh background */}
            <div 
                className="absolute inset-0 opacity-40 z-0" 
                style={{ 
                    backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,0,0,0.05) 1px, transparent 0)', 
                    backgroundSize: '40px 40px' 
                }} 
            />

            <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
                
                {/* Section Header */}
                <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16 md:mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_CONFIG}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                        <span className="text-[#D32F2F] font-bold tracking-widest uppercase text-xs sm:text-sm mb-3 block">
                            How We Work
                        </span>
                        
                        <TextReveal as="h2" className="text-3xl sm:text-5xl lg:text-6xl font-serif mb-4 sm:mb-5 leading-tight">
                            Our <span className="italic text-gray-900">Process</span>
                        </TextReveal>
                        
                        <TextReveal delay={0.12} className="max-w-2xl mx-auto">
                            <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-light">
                                A meticulously designed workflow that transforms your vision into a scalable, high-performance reality with absolute precision.
                            </p>
                        </TextReveal>
                    </motion.div>
                </div>

                {/* Steps List */}
                <div className="space-y-12 sm:space-y-16 md:space-y-24">
                    {processSteps.map((stepItem: ProcessStep, idx: number) => (
                        
                        <div 
                            key={idx} 
                            className={`flex flex-col lg:flex-row gap-6 sm:gap-10 lg:gap-16 items-center ${
                                idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                            }`}
                        >
                            
                            {/* Image Part */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.96, y: 24 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={VIEWPORT_CONFIG}
                                transition={{ duration: 0.75, ease: "easeOut" }}
                                className="w-full lg:w-1/2"
                            >
                                <div className="relative aspect-[3/2] rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-gray-100 group">
                                    <div className="absolute inset-0 bg-black/10 z-10 transition-colors group-hover:bg-transparent duration-700" />
                                    <img 
                                        src={stepItem.image} 
                                        alt={stepItem.title} 
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-in-out" 
                                    />
                                    <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 backdrop-blur-md bg-white/80 border border-white/50 text-black px-4 py-2 sm:px-6 sm:py-3 rounded-full font-serif text-lg sm:text-2xl font-bold shadow-lg">
                                        {stepItem.step}
                                    </div>
                                </div>
                            </motion.div>

                            {/* Text Part */}
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={VIEWPORT_CONFIG}
                                transition={{ duration: 0.75, delay: 0.08, ease: "easeOut" }}
                                className="w-full lg:w-1/2 space-y-4 sm:space-y-5"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="h-px w-6 bg-[#D32F2F]" />
                                    <span className="text-xs font-mono font-bold tracking-widest text-[#D32F2F] uppercase">
                                        Stage {stepItem.step}
                                    </span>
                                </div>

                                <TextReveal as="h3" className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-black leading-tight">
                                    {stepItem.title}
                                </TextReveal>
                                
                                <TextReveal delay={0.1}>
                                    <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed font-light">
                                        {stepItem.desc}
                                    </p>
                                </TextReveal>

                                {/* Process details tags */}
                                {stepItem.details && (
                                    <div className="pt-1 flex flex-wrap gap-2">
                                        {stepItem.details.split(" | ").map((detail: string, dIdx: number) => (
                                            <span 
                                                key={dIdx} 
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black text-[11px] font-mono text-gray-300 font-semibold border border-gray-200 tracking-wide"
                                            >
                                                <span className="w-1 h-1 rounded-full bg-[#D32F2F] shrink-0" />
                                                {detail}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </motion.div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}