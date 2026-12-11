import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api, unwrap } from '@/services/api';
import { V2_DISPLAY_NAME, V2_HANDLE, V2_PORTRAIT } from '@/components/v2/v2Constants';

const V2DataContext = createContext(null);

export function V2DataProvider({ children }) {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState({});

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const [hero, aboutPack, services, projects, skills, team, testimonials, site, categories] =
                    await Promise.all([
                        api.get('/public/hero').then((r) => unwrap(r)),
                        api.get('/public/about').then((r) => unwrap(r)),
                        api.get('/public/services').then((r) => unwrap(r)),
                        api.get('/public/projects').then((r) => unwrap(r)),
                        api.get('/public/skills').then((r) => unwrap(r)),
                        api.get('/public/team').then((r) => unwrap(r)),
                        api.get('/public/testimonials').then((r) => unwrap(r)),
                        api.get('/public/site-settings').then((r) => unwrap(r)),
                        api.get('/public/project-categories').then((r) => unwrap(r)).catch(() => []),
                    ]);
                if (!cancelled) {
                    setData({ hero, aboutPack, services, projects, skills, team, testimonials, site, categories });
                }
            } catch (e) {
                console.error(e);
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();
        return () => {
            cancelled = true;
        };
    }, []);

    const value = useMemo(() => {
        const site = data.site;
        const about = data.aboutPack?.about;
        const lead = (data.team || [])[0];
        const displayName = lead?.name || V2_DISPLAY_NAME;
        const tags = String(about?.tagline || '')
            .split(/[·•|,]/)
            .map((t) => t.trim())
            .filter(Boolean)
            .slice(0, 4)
            .map((t) => t.toUpperCase());

        return {
            loading,
            ...data,
            about,
            displayName,
            handle: V2_HANDLE,
            portraitUrl: V2_PORTRAIT,
            avatarUrl: V2_PORTRAIT,
            tagline: data.hero?.company_tagline || about?.tagline || 'Build. Ship. Scale.',
            headline: data.hero?.headline || 'Build it once. Ship it forever.',
            subheading:
                data.hero?.subheading ||
                about?.description ||
                'Full-stack web development — Laravel APIs, React frontends, WordPress & Shopify builds.',
            tags: tags.length
                ? tags
                : (data.skills || []).slice(0, 4).map((s) => String(s.name).toUpperCase()),
            site,
        };
    }, [data, loading]);

    return <V2DataContext.Provider value={value}>{children}</V2DataContext.Provider>;
}

export function useV2Data() {
    const ctx = useContext(V2DataContext);
    if (!ctx) throw new Error('useV2Data must be used within V2DataProvider');
    return ctx;
}
