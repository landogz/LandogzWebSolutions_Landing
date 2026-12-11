import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { api, unwrap } from '@/services/api';
import { prefersReducedMotion } from '@/sections/landing/sectionVariants';

export default function V2ContactPanel({ open, onClose, site }) {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sending, setSending] = useState(false);
    const reduce = prefersReducedMotion();

    async function submit(e) {
        e.preventDefault();
        setSending(true);
        try {
            await api.post('/public/contact', form).then((r) => unwrap(r));
            toast.success('Thanks! We will get back to you soon.');
            setForm({ name: '', email: '', subject: '', message: '' });
            onClose?.();
        } catch (err) {
            toast.error(err.message || 'Failed to send');
        } finally {
            setSending(false);
        }
    }

    return (
        <AnimatePresence>
            {open ? (
                <motion.div
                    className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0.01 : 0.2 }}
                >
                    <button
                        type="button"
                        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
                        aria-label="Close contact"
                        onClick={onClose}
                    />
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="v2-contact-title"
                        initial={reduce ? false : { y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={reduce ? undefined : { y: 24, opacity: 0 }}
                        className="relative z-10 w-full max-w-md rounded-t-3xl border border-slate-200/80 bg-[#F7F5F0] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl dark:border-white/10 dark:bg-slate-900"
                    >
                        <div className="mb-4 flex items-start justify-between gap-3">
                            <div>
                                <h2 id="v2-contact-title" className="font-display text-xl font-bold text-slate-900 dark:text-white">
                                    FAQs / Contact
                                </h2>
                                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                                    Tell us about your project — we reply within one business day.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200/60 dark:hover:bg-white/10"
                                aria-label="Close"
                            >
                                <span className="text-2xl leading-none">×</span>
                            </button>
                        </div>

                        {(site?.email || site?.phone) && (
                            <div className="mb-4 space-y-1 text-sm text-slate-600 dark:text-slate-400">
                                {site?.email ? (
                                    <p>
                                        <a className="font-medium text-sky-600 hover:underline dark:text-sky-400" href={`mailto:${site.email}`}>
                                            {site.email}
                                        </a>
                                    </p>
                                ) : null}
                                {site?.phone ? <p>{site.phone}</p> : null}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-3">
                            <Field
                                label="Name"
                                value={form.name}
                                onChange={(v) => setForm({ ...form, name: v })}
                                required
                                autoComplete="name"
                            />
                            <Field
                                label="Email"
                                type="email"
                                value={form.email}
                                onChange={(v) => setForm({ ...form, email: v })}
                                required
                                autoComplete="email"
                            />
                            <Field
                                label="Subject"
                                value={form.subject}
                                onChange={(v) => setForm({ ...form, subject: v })}
                            />
                            <label className="block">
                                <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                                    Message
                                </span>
                                <textarea
                                    required
                                    rows={4}
                                    value={form.message}
                                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                                    className="w-full rounded-xl border-slate-200 bg-white text-sm shadow-sm focus:border-sky-400 focus:ring-sky-400 dark:border-white/15 dark:bg-slate-800 dark:text-white"
                                />
                            </label>
                            <button
                                type="submit"
                                disabled={sending}
                                className="flex w-full min-h-[48px] items-center justify-center rounded-xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60 dark:bg-sky-500 dark:hover:bg-sky-400"
                            >
                                {sending ? 'Sending…' : 'Send message'}
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}

function Field({ label, value, onChange, type = 'text', required, autoComplete }) {
    return (
        <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</span>
            <input
                type={type}
                value={value}
                required={required}
                autoComplete={autoComplete}
                onChange={(e) => onChange(e.target.value)}
                className="w-full rounded-xl border-slate-200 bg-white text-sm shadow-sm focus:border-sky-400 focus:ring-sky-400 dark:border-white/15 dark:bg-slate-800 dark:text-white"
            />
        </label>
    );
}
