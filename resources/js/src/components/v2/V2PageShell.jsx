import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { v2PageVariants, v2Stagger, v2Item } from '@/components/v2/v2Motion';
import { useV2Data } from '@/components/v2/V2DataContext';

export default function V2PageShell({ title, eyebrow, subtitle, children, wide }) {
    const { displayName, site } = useV2Data();
    const pageTitle = title ? `${title} · ${displayName}` : `${displayName} · Portfolio v2`;
    const variants = v2PageVariants();

    return (
        <>
            <Helmet>
                <title>{pageTitle}</title>
                {subtitle ? <meta name="description" content={String(subtitle).slice(0, 160)} /> : null}
                {site?.favicon_url ? <link rel="icon" href={site.favicon_url} sizes="any" /> : null}
            </Helmet>
            <motion.div
                key={title || 'page'}
                variants={variants}
                initial="initial"
                animate="animate"
                exit="exit"
                className={wide ? 'w-full' : 'mx-auto max-w-5xl'}
            >
                {(eyebrow || title || subtitle) && (
                    <motion.header variants={v2Stagger()} initial="hidden" animate="show" className="mb-8 sm:mb-10">
                        {eyebrow ? (
                            <motion.p
                                variants={v2Item()}
                                className="text-xs font-bold uppercase tracking-[0.28em] text-sky-600 dark:text-sky-400"
                            >
                                {eyebrow}
                            </motion.p>
                        ) : null}
                        {title ? (
                            <motion.h1
                                variants={v2Item()}
                                className="mt-2 font-display text-[clamp(1.75rem,3.5vw+0.6rem,2.75rem)] font-black leading-[1.12] tracking-tight text-slate-900 dark:text-white"
                            >
                                {title}
                            </motion.h1>
                        ) : null}
                        {subtitle ? (
                            <motion.p
                                variants={v2Item()}
                                className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
                            >
                                {subtitle}
                            </motion.p>
                        ) : null}
                    </motion.header>
                )}
                {children}
            </motion.div>
        </>
    );
}
