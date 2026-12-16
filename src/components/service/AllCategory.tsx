"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { servicesData } from "@/lib/servicesData";
import { TextReveal, VIEWPORT_CONFIG } from "@/components/common/MotionPrimitives";

// Map category slugs to video URLs (add/update as needed)
const categoryVideos: Record<string, string> = {
    "branding": "https://admin.wac.co/uploads/expirence_10_1d7ae97828.mp4",
    "experience-design": "https://admin.wac.co/uploads/expirence_10_1d7ae97828.mp4",
    "content-production": "https://admin.wac.co/uploads/expirence_10_1d7ae97828.mp4",
    "digital-marketing": "https://admin.wac.co/uploads/expirence_10_1d7ae97828.mp4",
};

// Interactive Service Categories Sub-component
export default function ServiceCategories() {

    const categories = Object.values(servicesData);

    return (

        <section className="py-12 sm:py-16 bg-white text-black relative overflow-hidden">


            <div className="container mx-auto px-4 sm:px-6 md:px-12">


                {/* Section Intro */}
                <div className="mb-10 md:mb-14 flex flex-col items-center text-center">


                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                        className="inline-flex items-center gap-2 mb-4 sm:mb-5 px-4 py-1.5 sm:px-5 sm:py-2 rounded-full backdrop-blur-md bg-black/5 border border-black/10"
                    >
                        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D32F2F]" />
                        <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-black">Disciplines</span>
                    </motion.div>


                    <TextReveal as="h2" delay={0.08} className="text-3xl sm:text-5xl lg:text-6xl font-serif leading-tight mb-4 sm:mb-5">
                        Our Service <span className="text-gray-900 italic">Ecosystem</span>
                    </TextReveal>


                    <TextReveal delay={0.16} className="max-w-2xl">
                        <p className="text-sm sm:text-base md:text-lg text-gray-500">
                            Hover over our core disciplines to explore the specific capabilities and solutions we deploy for our partners.
                        </p>
                    </TextReveal>


                </div>



                {/* Categories Layout */}
                <div className="flex flex-col">

                    {categories.map((category, idx) => (
                        <div key={category.slug}>
                            <CategoryRow
                                title={category.title}
                                video={categoryVideos[category.slug] ?? "https://admin.wac.co/uploads/expirence_10_1d7ae97828.mp4"}
                                subServices={category.subServices}
                                link={`/service/${category.slug}`}
                                reverse={idx % 2 !== 0}
                            />
                            {idx < categories.length - 1 && <SectionSeparator />}
                        </div>
                    ))}

                </div>

            </div>

        </section>

    );

}




// Modern Geometric Separator
function SectionSeparator() {
    return (
        <div className="w-full flex items-center justify-center py-8 sm:py-12 md:py-16 relative">
            <div className="w-full h-px bg-linear-to-r from-transparent via-gray-300 to-transparent"></div>
            <div className="absolute w-3.5 h-3.5 rotate-45 border border-gray-300 bg-white shadow-xs"></div>
        </div>
    );
}




// Reusable Row Component for Categories
function CategoryRow({ title, video, subServices, link, reverse = false }: {
    title: string;
    video: string;
    subServices: { name: string; slug: string }[];
    link: string;
    reverse?: boolean;
}) {

    return (

        <div className={`flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-8 sm:gap-12 lg:gap-20 relative group/row`}>


            {/* Left Content: Title & List */}
            <div className="w-full lg:w-1/2">

                <TextReveal as="h3" className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4 sm:mb-5">
                    {title}
                </TextReveal>


                <div className="flex flex-col w-full">

                    {subServices.map((sub, idx) => (

                        <Link key={sub.slug} href={`${link}#${sub.slug}`}>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={VIEWPORT_CONFIG}
                                transition={{ duration: 0.4, delay: idx * 0.08 }}
                                className="group/item border-b border-gray-200 py-4 sm:py-5 pr-3 sm:pr-6 relative overflow-hidden flex items-center justify-between gap-4 cursor-pointer"
                            >

                                {/* Hover accent background slide */}
                                <div className="absolute inset-0 bg-gray-50 -translate-x-full group-hover/item:translate-x-0 transition-transform duration-500 ease-out z-0"></div>

                                <span className="text-base sm:text-xl md:text-2xl font-medium relative z-10 group-hover/item:text-[#D32F2F] transition-colors duration-300">
                                    {sub.name}
                                </span>

                                <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-gray-300 group-hover/item:text-[#D32F2F] group-hover/item:translate-x-1 group-hover/item:-translate-y-1 transition-all duration-300 relative z-10" />

                            </motion.div>
                        </Link>

                    ))}

                </div>


                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 }}
                    className="mt-7 sm:mt-10"
                >
                    <Link href={link} className="inline-flex items-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-widest text-black hover:text-[#D32F2F] transition-colors group/link pb-2 border-b-2 border-black hover:border-[#D32F2F]">
                        Explore Full Service
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                    </Link>
                </motion.div>


            </div>



            {/* Right Content: Stunning Video Presenter */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.8, type: "spring", stiffness: 50 }}
                className="w-full lg:w-1/2 aspect-[16/10] sm:aspect-video lg:aspect-square relative rounded-2xl sm:rounded-[2rem] md:rounded-[3rem] overflow-hidden"
            >


                {/* Dynamic Video */}
                <video
                    src={video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover scale-100 group-hover/row:scale-105 transition-transform duration-1000 ease-in-out"
                />

            </motion.div>


        </div>

    );

}