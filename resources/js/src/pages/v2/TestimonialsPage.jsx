import { motion } from 'framer-motion';
import { useV2Data } from '@/components/v2/V2DataContext';
import V2PageShell from '@/components/v2/V2PageShell';
import { v2CardClass, v2Item, v2Stagger } from '@/components/v2/v2Motion';

export default function TestimonialsPage() {
    const { testimonials } = useV2Data();
    const list = testimonials || [];

    return (
        <V2PageShell
            eyebrow="Testimonials"
            title="What clients say."
            subtitle="Real feedback from people I built with."
        >
            <motion.div
                variants={v2Stagger()}
                initial="hidden"
                animate="show"
                className="grid gap-4 md:grid-cols-2"
            >
                {list.length ? (
                    list.map((t) => (
                        <motion.blockquote key={t.id} variants={v2Item()} className={v2CardClass}>
                            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
                                “{t.message}”
                            </p>
                            <footer className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-white/10">
                                {t.photo_url ? (
                                    <img
                                        src={t.photo_url}
                                        alt=""
                                        className="h-11 w-11 rounded-full object-cover"
                                    />
                                ) : (
                                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-500/15 font-bold text-sky-700 dark:text-sky-300">
                                        {(t.client_name || '?').charAt(0)}
                                    </span>
                                )}
                                <div>
                                    <p className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                                        {t.client_name}
                                    </p>
                                    {t.company ? (
                                        <p className="text-xs text-slate-500">{t.company}</p>
                                    ) : null}
                                </div>
                            </footer>
                        </motion.blockquote>
                    ))
                ) : (
                    <p className="text-sm text-slate-500">Testimonials will appear here once published.</p>
                )}
            </motion.div>
        </V2PageShell>
    );
}
