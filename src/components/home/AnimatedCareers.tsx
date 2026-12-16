"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { TextReveal } from "../common/MotionPrimitives";




export default function AnimatedCareers() {


    const sectionRef = useRef<HTMLElement>(null);


    return (


        <section ref={sectionRef} className="w-full bg-[#050505] text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 lg:px-16 overflow-hidden relative">


            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none"></div>


            <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 sm:gap-12 lg:gap-20 relative z-10">


                {/* Left Side: Stunning Image Reveal */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
                    whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full lg:w-1/2 relative group"
                >

                    <div className="w-full aspect-[4/3] sm:aspect-square md:aspect-4/3 lg:aspect-square rounded-2xl sm:rounded-[2rem] overflow-hidden relative border border-white/10 shadow-[0_0_50px_-15px_rgba(255,255,255,0.05)]">

                        {/* Sample high quality image for careers vibe */}
                        <img
                            src="/home/careers/1200 x 800-01.jpg.jpg"
                            alt="Team Collaboration"
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                        />

                        {/* Elegant Dark Gradient Overlay */}
                        <div className="absolute inset-0 bg-linear-to-tr from-[#050505]/80 via-transparent to-transparent z-10"></div>

                    </div>


                    {/* Floating Accent Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20, x: -10 }}
                        whileInView={{ opacity: 1, y: 0, x: 0 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                        className="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:left-4 md:bottom-10 md:-left-6 lg:-left-10 z-20 bg-white/10 backdrop-blur-xl border border-white/20 p-4 sm:p-5 rounded-2xl sm:rounded-3xl shadow-2xl"
                    >


                        <div className="flex items-center gap-3 sm:gap-4">


                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-linear-to-br from-blue-500 to-purple-500 flex items-center justify-center shrink-0">
                                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                            </div>


                            <div>
                                <h4 className="font-bold text-base sm:text-lg text-white">Join the best.</h4>
                                <p className="text-gray-300 text-xs sm:text-sm">We&apos;re actively hiring.</p>
                            </div>


                        </div>


                    </motion.div>


                </motion.div>



                {/* Right Side: Engaging Copy */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">


                    <div>

                        <motion.span
                            initial={{ opacity: 0, x: -16 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.12 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center gap-3 mb-4 sm:mb-6"
                        >
                            <span className="w-8 h-px bg-white/30"></span>
                            <span className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-gray-400">Careers</span>
                        </motion.span>


                        <TextReveal as="h2" className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium tracking-tight mb-5 sm:mb-6 leading-[1.18] text-white">
                            We Help You With Brand Positioning <br className="hidden sm:inline" />
                            & Empower the Business
                        </TextReveal>

                    </div>


                    <TextReveal delay={0.15} className="mb-8 sm:mb-10 max-w-xl">
                        <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed">
                            !!Unlock untapped potential and accelerate business
                            with tailored strategies. Dominate the market
                            and leave competitors in the dust !!
                        </p>
                    </TextReveal>


                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col sm:flex-row gap-4 sm:gap-5"
                    >

                        <Link href="/contact">
                            <button className="group relative inline-flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-semibold overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] cursor-pointer">

                                <span className="relative z-10">Consult Now!</span>

                                <ArrowUpRight className="w-5 h-5 relative z-10 group-hover:rotate-45 transition-transform duration-300" />

                                <div className="absolute inset-0 bg-gray-200 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>

                            </button>
                        </Link>

                    </motion.div>


                </div>


            </div>


        </section>


    );


}
