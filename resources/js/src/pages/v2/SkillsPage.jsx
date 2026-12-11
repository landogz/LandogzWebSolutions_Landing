import { motion } from 'framer-motion';
import { useV2Data } from '@/components/v2/V2DataContext';
import V2PageShell from '@/components/v2/V2PageShell';
import SkillIcon from '@/components/landing/SkillIcon';
import { groupSkillsByCategory } from '@/utils/groupSkillsByCategory';
import { v2CardClass, v2Item, v2Stagger } from '@/components/v2/v2Motion';

export default function SkillsPage() {
    const { skills } = useV2Data();
    const groups = groupSkillsByCategory(skills || []);

    return (
        <V2PageShell
            eyebrow="Skills"
            title="The stack I ship with."
            subtitle="Languages, frameworks, and tools from day-to-day delivery."
        >
            <motion.div variants={v2Stagger()} initial="hidden" animate="show" className="space-y-6">
                {groups.length ? (
                    groups.map(([category, items]) => (
                        <motion.section key={category} variants={v2Item()} className={v2CardClass}>
                            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                                {category}
                            </h2>
                            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                                {items.map((s) => (
                                    <li
                                        key={s.id || s.name}
                                        className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2.5 dark:border-white/10 dark:bg-slate-800/50"
                                    >
                                        <SkillIcon name={s.name} iconUrl={s.icon_url} className="h-8 w-8 shrink-0" />
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                                                {s.name}
                                            </p>
                                            {s.proficiency != null ? (
                                                <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                                                    <div
                                                        className="h-full rounded-full bg-sky-500"
                                                        style={{ width: `${Math.min(100, Number(s.proficiency) || 0)}%` }}
                                                    />
                                                </div>
                                            ) : null}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </motion.section>
                    ))
                ) : (
                    <p className="text-sm text-slate-500">Skills will appear here once published.</p>
                )}
            </motion.div>
        </V2PageShell>
    );
}
