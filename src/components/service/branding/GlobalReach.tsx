"use client";

import { BorderBeam } from "@/components/ui/border-beam";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";





export default function GlobalReach() {

    return (


        <section className="bg-black text-white py-14 sm:py-20 mx-2 sm:mx-4 md:mx-6 mb-10 md:mb-14 rounded-[2rem] sm:rounded-[3rem] md:rounded-[4rem] shadow-2xl overflow-hidden relative border border-white/10">


            {/* Sophisticated Dark Background with Noise */}
            <div className="absolute inset-0 z-0">

                {/* <div className="absolute inset-0 bg-linear-to-b from-neutral-900 via-black to-[#050505]"></div> */}
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url('https://grainy-gradients.vercel.app/noise.svg')" }}></div>

                {/* Subtle Gold/Bronze Ambient Glow */}
                <motion.div
                    animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.1, 1] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-0 right-0 w-[600px] h-[600px] bg-amber-600/10 rounded-full blur-[100px]"
                ></motion.div>

            </div>


            <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">


                <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start justify-between mb-12 sm:mb-16 max-w-7xl mx-auto">


                    <div className="w-full lg:w-1/2">


                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, type: 'spring' }}
                            className="inline-flex items-center gap-2.5 mb-5 sm:mb-6 px-4 py-2 rounded-full border border-amber-500/20 bg-amber-500/10 backdrop-blur-xl shadow-[0_0_30px_rgba(245,158,11,0.15)]"
                        >
                            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500" />
                            <span className="text-xs font-bold tracking-[0.2em] uppercase text-amber-100">Global Authority</span>
                        </motion.div>


                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] tracking-tight"
                        >

                            Industry <br className="hidden md:block" />

                            <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-500 via-amber-400 to-yellow-600 italic font-light">Recognition</span>

                        </motion.h2>

                    </div>


                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        className="w-full lg:w-1/2 lg:pt-14"
                    >

                        <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed font-light lg:border-l lg:border-white/10 lg:pl-10">
                            Our brand architectures transcend aesthetics—they dominate markets, define culture, and command authoritative presence across the globe&apos;s most prestigious media venues.
                        </p>

                    </motion.div>

                </div>


                {/* Responsive Card Grid for Publications/Awards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 max-w-7xl mx-auto">

                    {[

                        { name: "VOGUE", label: "Editorial Excellence", metric: "Digital Feature", img: "https://images.unsplash.com/photo-1579621970227-1471d2bfe36b?q=80&w=800&auto=format&fit=crop" },
                        { name: "FORBES", label: "Market Disruption", metric: "Innovation Award", img: "https://images.unsplash.com/photo-1628126235206-5260b9ea6441?q=80&w=600&auto=format&fit=crop" },
                        { name: "WIRED", label: "Tech Forward Design", metric: "Annual Review", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop" },
                        { name: "TIME", label: "Global Impact", metric: "Annual Review", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop" },


                    ].map((item, i) => (

                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95, y: 30 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.8, delay: i * 0.1, type: "spring", stiffness: 60 }}
                            className="group relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white/5 border border-white/10 h-[240px] sm:h-[280px] lg:h-[300px] hover:border-amber-500/30 transition-colors duration-500"
                        >


                            {/* Background Image with Parallax & Hover Effect */}
                            <div className="absolute inset-0">
                                <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-700 z-10"></div>
                                <div className="absolute inset-0 bg-linear-to-t from-black via-black/40 to-transparent z-10"></div>
                                <img src={item.img} alt={item.name} loading="lazy" className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000 ease-out opacity-60 group-hover:opacity-80 mix-blend-luminosity" />
                            </div>


                            {/* Content Overlay */}
                            <div className="relative z-20 h-full p-5 sm:p-6 flex flex-col justify-between">


                                <div className="flex justify-between items-start">

                                    <span className="inline-block px-3 py-1 rounded-full border border-white/10 bg-black/50 backdrop-blur-xl text-[10px] font-bold tracking-[0.2em] uppercase text-gray-300 shadow-xl">
                                        {item.metric}
                                    </span>

                                    <div className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center opacity-100 sm:opacity-0 group-hover:opacity-100 sm:-translate-x-2 group-hover:translate-x-0 transition-all duration-500 group-hover:bg-amber-500/20 group-hover:border-amber-500/30">
                                        <ArrowUpRight className="w-4 h-4 text-white group-hover:text-amber-400" />
                                    </div>

                                </div>


                                <div>
                                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-500/90 mb-2 sm:opacity-0 sm:translate-y-2 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{item.label}</p>
                                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wider group-hover:text-amber-50 transition-colors duration-500 drop-shadow-xl">
                                        {item.name}
                                    </h3>
                                </div>

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>


            <BorderBeam
                duration={6}
                size={900}
                className="from-transparent via-yellow-500 to-transparent"
            />

            <BorderBeam
                duration={6}
                delay={3}
                size={900}
                borderWidth={2}
                className="from-transparent via-amber-500 to-transparent"
            />


        </section>


    )


}