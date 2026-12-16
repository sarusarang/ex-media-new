"use client";

import { motion } from "framer-motion";
import { PlayCircle, ArrowRight } from "lucide-react";
import Link from "next/link";




export default function HeroSlider() {



    return (



        <section className="relative w-full h-screen overflow-hidden">


            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
            >
                <source src="/home/hero/Award Winning Production Company - Ridder Films Commercial Ad.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>


            {/* Dark Inset Overlay */}
            <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent z-10" />



            {/* Content Container */}
            <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-12 h-full flex flex-col justify-center pt-20 sm:pt-24 text-white">


                <div className="max-w-3xl">


                    <div className="overflow-hidden mb-4">
                        <motion.h1
                            initial={{ opacity: 0, y: 48, filter: "blur(8px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-[-0.04em] leading-[1.06] drop-shadow-2xl font-serif italic"
                        >
                            Think Beyond <br />
                            <span className="text-transparent bg-clip-text bg-linear-to-b from-white to-white/60 drop-shadow-none">
                                Your Ads
                            </span>
                        </motion.h1>
                    </div>


                    <div className="overflow-hidden mb-8 sm:mb-10">
                        <motion.p
                            initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed font-light max-w-2xl drop-shadow-md font-serif italic"
                        >
                            We are driving brand success through innovation, creativity, and strategic excellence.
                        </motion.p>
                    </div>


                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col sm:flex-row gap-3.5 sm:gap-4"
                    >

                        <Link href="/deliverables" className="w-full sm:w-auto">
                            <button className="group flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-bold uppercase tracking-wider text-sm rounded-full hover:bg-gray-100 hover:scale-105 hover:shadow-xl transition-all w-full sm:w-auto font-serif italic hover:cursor-pointer">
                                <PlayCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                Our Work
                            </button>
                        </Link>

                        <Link href="/service" className="w-full sm:w-auto">
                            <button className="group flex items-center justify-center gap-2 px-8 py-4 bg-transparent border border-white text-white font-bold uppercase tracking-wider text-sm rounded-full hover:bg-white/10 hover:scale-105 hover:shadow-xl transition-all w-full sm:w-auto font-serif italic hover:cursor-pointer">
                                Services
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </Link>

                    </motion.div>


                </div>


            </div>


        </section>



    );


}
