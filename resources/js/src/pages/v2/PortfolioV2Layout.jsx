import { cloneElement, useEffect, useState } from 'react';
import { useOutlet, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';
import { V2DataProvider, useV2Data } from '@/components/v2/V2DataContext';
import V2Sidebar from '@/components/v2/V2Sidebar';
import V2ContactPanel from '@/components/v2/V2ContactPanel';
import ProjectCaseStudyModal from '@/components/landing/ProjectCaseStudyModal';

export default function PortfolioV2Layout() {
    return (
        <V2DataProvider>
            <V2Shell />
        </V2DataProvider>
    );
}

function V2Shell() {
    const { dark, toggle } = useTheme();
    const location = useLocation();
    const ctx = useV2Data();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [contactOpen, setContactOpen] = useState(false);
    const [projectModal, setProjectModal] = useState(null);

    useEffect(() => {
        if (!mobileOpen) return undefined;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = prev;
        };
    }, [mobileOpen]);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    }, [location.pathname]);

    if (ctx.loading) {
        return (
            <div className="flex min-h-[100dvh] items-center justify-center bg-[#F7F5F0] dark:bg-slate-950">
                <div className="h-10 w-10 animate-pulse rounded-2xl bg-sky-400/40" aria-hidden />
                <span className="sr-only">Loading portfolio</span>
            </div>
        );
    }

    return (
        <div className="min-h-[100dvh] bg-[#F7F5F0] text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
            <div
                className="pointer-events-none fixed inset-0 opacity-70 dark:opacity-40"
                aria-hidden
                style={{
                    backgroundImage:
                        'radial-gradient(ellipse 90% 60% at 80% -10%, rgba(91,141,239,0.18), transparent 55%), radial-gradient(ellipse 50% 40% at 10% 90%, rgba(148,163,184,0.12), transparent 50%)',
                }}
            />

            <V2Sidebar
                site={ctx.site}
                displayName={ctx.displayName}
                handle={ctx.handle}
                avatarUrl={ctx.portraitUrl}
                dark={dark}
                onToggleTheme={toggle}
                mobileOpen={mobileOpen}
                onCloseMobile={() => setMobileOpen(false)}
            />

            <div className="relative lg:pl-[17.5rem]">
                <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200/70 bg-[#F7F5F0]/90 px-4 py-3 pt-[calc(0.75rem+env(safe-area-inset-top))] backdrop-blur-md lg:hidden dark:border-white/10 dark:bg-slate-950/90">
                    <button
                        type="button"
                        onClick={() => setMobileOpen(true)}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white dark:border-white/15 dark:bg-slate-900"
                        aria-label="Open menu"
                    >
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <p className="truncate font-display text-sm font-bold">{ctx.displayName}</p>
                    <button
                        type="button"
                        onClick={() => setContactOpen(true)}
                        className="rounded-full bg-slate-900 px-3 py-2 text-xs font-semibold text-white dark:bg-sky-500"
                    >
                        Contact
                    </button>
                </header>

                <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:py-10">
                    <div className="mb-4 hidden justify-end lg:flex">
                        <button
                            type="button"
                            onClick={() => setContactOpen(true)}
                            className="min-h-[44px] shrink-0 items-center justify-center rounded-full bg-slate-900 px-5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800 inline-flex dark:bg-sky-500 dark:hover:bg-sky-400"
                        >
                            FAQs / Contact
                        </button>
                    </div>

                    <AnimatedOutlet
                        context={{ openContact: () => setContactOpen(true), openProject: setProjectModal }}
                    />
                </main>
            </div>

            <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-40 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-sky-500 shadow-xl shadow-sky-500/30 transition hover:scale-105 dark:border-slate-800"
                aria-label="Open contact"
            >
                <img src={ctx.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
            </button>

            <V2ContactPanel open={contactOpen} onClose={() => setContactOpen(false)} site={ctx.site} />
            {projectModal ? <ProjectCaseStudyModal project={projectModal} onClose={() => setProjectModal(null)} /> : null}
        </div>
    );
}

function AnimatedOutlet({ context }) {
    const location = useLocation();
    const element = useOutlet(context);
    return (
        <AnimatePresence mode="wait" initial={false}>
            {element ? cloneElement(element, { key: location.pathname }) : null}
        </AnimatePresence>
    );
}
