import { prefersReducedMotion } from '@/sections/landing/sectionVariants';

const easeOut = [0.22, 1, 0.36, 1];

export function v2PageVariants() {
    const reduce = prefersReducedMotion();
    return {
        initial: { opacity: 0, y: reduce ? 0 : 18, filter: reduce ? 'none' : 'blur(4px)' },
        animate: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { duration: reduce ? 0.01 : 0.45, ease: easeOut },
        },
        exit: {
            opacity: 0,
            y: reduce ? 0 : -10,
            filter: reduce ? 'none' : 'blur(3px)',
            transition: { duration: reduce ? 0.01 : 0.28, ease: easeOut },
        },
    };
}

export function v2Stagger() {
    const reduce = prefersReducedMotion();
    return {
        hidden: {},
        show: {
            transition: {
                staggerChildren: reduce ? 0 : 0.08,
                delayChildren: reduce ? 0 : 0.06,
            },
        },
    };
}

export function v2Item() {
    const reduce = prefersReducedMotion();
    return {
        hidden: { opacity: 0, y: reduce ? 0 : 16 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: reduce ? 0.01 : 0.4, ease: easeOut },
        },
    };
}

export const v2CardClass =
    'rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-[0_8px_30px_rgba(59,130,246,0.06)] backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/80 dark:shadow-none sm:p-5';
