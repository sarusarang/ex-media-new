"use client";

import Orb from "../Orb";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { TextReveal } from "../common/MotionPrimitives";



export default function AiOrb() {


    return (

        <section className="w-full min-h-[75vh] sm:h-screen relative bg-[#050505] overflow-hidden flex items-center justify-center py-16 sm:py-0">


            {/* Orb Background */}
            <div className="absolute inset-0 z-0 flex items-center justify-center">
                <Orb
                    hoverIntensity={0.15}
                    rotateOnHover
                    hue={15}
                    forceHoverState={false}
                    backgroundColor="#050505"
                />
            </div>


            {/* Seamless Vignette Overlay for better text readability */}
            <div className="absolute inset-0 pointer-events-none z-10" style={{ background: 'radial-gradient(circle at center, transparent 0%, #050505 100%)' }}></div>


            {/* Foreground Content */}
            <div className="relative z-20 flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 text-center w-full max-w-5xl mx-auto pointer-events-none">


                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                >
                    <div className="mb-4 inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs sm:text-sm font-medium text-white backdrop-blur-md pointer-events-auto hover:bg-white/10 transition-colors cursor-pointer shadow-xl">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <span>AI-Powered Experiences</span>
                    </div>
                </motion.div>


                <TextReveal
                    as="h2"
                    delay={0.12}
                    className="mb-7 sm:mb-8 max-w-4xl text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white pointer-events-auto leading-tight"
                >
                    Intelligent Design <br className="hidden md:block" />
                    For The <span className="bg-linear-to-r from-purple-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">Future.</span>
                </TextReveal>

              

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-3.5 sm:gap-4 sm:flex-row items-center justify-center w-full sm:w-auto pointer-events-auto"
                >
                    <Link href="/contact" className="w-full sm:w-auto">
                        <button className="w-full sm:w-auto rounded-full bg-white px-8 py-3 sm:py-2.5 font-semibold text-black transition-transform hover:scale-105 shadow-[0_0_40px_-10px_rgba(255,255,255,0.2)] hover:cursor-pointer">
                            Get Started
                        </button>
                    </Link>
                    
                    <Link href="/service" className="w-full sm:w-auto">
                        <button className="w-full sm:w-auto rounded-full border border-white/20 bg-black/40 px-8 py-3 sm:py-2.5 font-semibold text-white backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/40 hover:cursor-pointer">
                            Learn More
                        </button>
                    </Link>

                </motion.div>

            </div>


        </section>


    );


}