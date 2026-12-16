"use client";

import { motion, type Variants } from "framer-motion";
import React from "react";

const EXPO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_CONFIG = { once: true, amount: 0.12 } as const;

/**
 * Masked upward text reveal for headings, subtitles, and short copy.
 * Animates smoothly into view as the user scrolls on desktop and mobile.
 */
export function TextReveal({
    children,
    delay = 0,
    duration = 0.75,
    className = "",
    as = "div",
}: {
    children: React.ReactNode;
    delay?: number;
    duration?: number;
    className?: string;
    as?: "div" | "span" | "p" | "h1" | "h2" | "h3" | "h4";
}) {
    const MotionTag = motion[as];
    return (
        <span className="block overflow-hidden">
            <MotionTag
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration, delay, ease: EXPO_EASE }}
                className={className}
            >
                {children}
            </MotionTag>
        </span>
    );
}

/**
 * Word-by-word upward mask reveal for display titles and taglines.
 */
export function WordReveal({
    text,
    className = "",
    delay = 0,
    stagger = 0.045,
}: {
    text: string;
    className?: string;
    delay?: number;
    stagger?: number;
}) {
    const container: Variants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: stagger,
                delayChildren: delay,
            },
        },
    };
    const wordVar: Variants = {
        hidden: { opacity: 0, y: "100%" },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.65, ease: EXPO_EASE },
        },
    };

    const words = text.split(" ");
    return (
        <motion.span
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className={`inline ${className}`}
        >
            {words.map((word, idx) => (
                <span key={idx} className="inline-block overflow-hidden align-bottom">
                    <motion.span variants={wordVar} className="inline-block">
                        {word}
                    </motion.span>
                    {idx < words.length - 1 ? "\u00A0" : ""}
                </span>
            ))}
        </motion.span>
    );
}

/**
 * Smooth scroll-triggered block reveal for cards, grids, and visual containers.
 */
export function RevealBlock({
    children,
    delay = 0,
    y = 24,
    duration = 0.65,
    className = "",
}: {
    children: React.ReactNode;
    delay?: number;
    y?: number;
    duration?: number;
    className?: string;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration, delay, ease: EXPO_EASE }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
