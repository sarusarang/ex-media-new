"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { TrendingUp, Users, Globe, Award } from "lucide-react";
import { TextReveal, VIEWPORT_CONFIG } from "@/components/common/MotionPrimitives";





// CountUp Custom Component
const CountUp = ({ value, prefix = "", suffix = "" }: { value: number, prefix?: string, suffix?: string }) => {

    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });
    const count = useMotionValue(0);
    const rounded = useSpring(count, { damping: 50, stiffness: 100, mass: 1 });


    useEffect(() => {
        if (inView) {
            count.set(value);
        }
    }, [inView, count, value]);


    useEffect(() => {
        return rounded.on("change", (latest) => {
            if (ref.current) {
                ref.current.textContent = prefix + Math.floor(latest) + suffix;
            }
        });
    }, [rounded, prefix, suffix]);


    return <span ref={ref}>{prefix}0{suffix}</span>;

}




export default function OurImpact() {



    // Stats Array
    const stats = [
        {
            icon: Globe,
            value: 15,
            prefix: "",
            suffix: "+",
            label: "Countries Reached",
            desc: "Global campaigns executed across continents.",
            color: "text-blue-600",
            bgGlow: "from-blue-200 to-transparent",
        },
        {
            icon: Users,
            value: 10,
            prefix: "",
            suffix: "M+",
            label: "Active Users Served",
            desc: "Frictionless digital experiences delivered daily.",
            color: "text-purple-600",
            bgGlow: "from-purple-200 to-transparent",
        },
        {
            icon: TrendingUp,
            value: 500,
            prefix: "$",
            suffix: "M+",
            label: "Revenue Generated",
            desc: "Measurable ROI driven by data and design.",
            color: "text-emerald-600",
            bgGlow: "from-emerald-200 to-transparent",
        },
        {
            icon: Award,
            value: 99,
            prefix: "",
            suffix: "%",
            label: "Client Retention",
            desc: "Building enduring partnerships based on trust and results.",
            color: "text-[#D32F2F]",
            bgGlow: "from-red-200 to-transparent",
        }
    ];



    return (


        <section className="py-12 sm:py-16 bg-white text-black relative overflow-hidden border-t-2 border-gray-200 border-dashed">

            <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">


                {/* Section Header */}
                <div className="flex flex-col items-center text-center mb-10 sm:mb-14">


                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full backdrop-blur-xl bg-black/5 border border-black/10 shadow-sm"
                    >
                        <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D32F2F]" />
                        <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-black">The Results</span>

                    </motion.div>


                    <TextReveal as="h2" delay={0.08} className="text-3xl sm:text-5xl lg:text-6xl font-serif leading-tight mb-3 sm:mb-4">
                        Our <span className="text-gray-900 italic">Impact</span>
                    </TextReveal>


                    <TextReveal delay={0.16} className="max-w-2xl mx-auto">
                        <p className="text-sm sm:text-base md:text-lg text-gray-500">
                            We measure our success by the absolute scale of our partners&apos; growth. These are the numbers that define our legacy.
                        </p>
                    </TextReveal>


                </div>



                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 auto-rows-fr relative">


                    {stats.map((stat, idx) => (

                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={VIEWPORT_CONFIG}
                            transition={{ duration: 0.6, delay: idx * 0.1, type: "spring", stiffness: 60 }}
                            className="h-full group flex flex-col items-start p-6 sm:p-7 bg-gray-50 rounded-2xl sm:rounded-3xl transition-all duration-500 hover:bg-white border border-gray-200 hover:shadow-xl hover:-translate-y-1"
                        >

                            {/* Icon Container */}
                            <div className="mb-6 sm:mb-8 w-12 h-12 rounded-full flex items-center justify-center bg-white border border-gray-100 group-hover:scale-110 group-hover:shadow-md transition-all duration-500">
                                <stat.icon className={`w-5 h-5 text-gray-400 group-hover:${stat.color} transition-colors duration-500`} />
                            </div>

                            {/* Value text string (CountUp Animation) */}
                            <div className="text-4xl sm:text-5xl font-serif font-bold text-gray-900 mb-3 tracking-tight">
                                <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                            </div>

                            {/* Label */}
                            <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-2">
                                {stat.label}
                            </h3>

                            {/* Description */}
                            <p className="text-sm text-gray-500 leading-relaxed mt-auto">
                                {stat.desc}
                            </p>

                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
