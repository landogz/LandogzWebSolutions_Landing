function prefersReducedMotion() {
    if (typeof window === 'undefined' || !window.matchMedia) {
        return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const reduced = prefersReducedMotion();
const easeOut = [0.22, 1, 0.36, 1];

/** Fade-up on scroll (Framer whileInView) */
export const sectionVariants = {
    hidden: { opacity: 0, y: reduced ? 0 : 28 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: reduced ? 0.01 : 0.5, ease: easeOut },
    },
};

export const staggerContainer = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: reduced ? 0 : 0.07,
            delayChildren: reduced ? 0 : 0.04,
        },
    },
};

export const staggerItem = {
    hidden: { opacity: 0, y: reduced ? 0 : 14 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: reduced ? 0.01 : 0.35, ease: easeOut },
    },
};

/** Faster stagger for chips / logos (keep total reveal short) */
export const chipStagger = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: reduced ? 0 : 0.03,
            delayChildren: reduced ? 0 : 0.02,
        },
    },
};

export const chipItem = {
    hidden: { opacity: 0, y: reduced ? 0 : 8, scale: reduced ? 1 : 0.96 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: reduced ? 0.01 : 0.28, ease: easeOut },
    },
};

export { prefersReducedMotion };
