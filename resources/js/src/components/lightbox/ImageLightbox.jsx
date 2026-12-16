import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

/**
 * Fullscreen image viewer. Reusable for any list of image URLs.
 * Props: images (string[]), index (number | null), onClose(), onChange(nextIndex), alt.
 */
export default function ImageLightbox({ images = [], index = null, onClose, onChange, alt = 'Image' }) {
    const closeRef = useRef(null);
    const touchStartX = useRef(null);
    const isOpen = index !== null && images[index];
    const count = images.length;

    const go = useCallback(
        (step) => {
            if (count > 1) {
                onChange((index + step + count) % count);
            }
        },
        [count, index, onChange],
    );

    useEffect(() => {
        if (!isOpen) {
            return undefined;
        }
        closeRef.current?.focus();

        // Capture phase so Esc closes only the lightbox, not a parent modal.
        const onKey = (e) => {
            if (e.key === 'Escape') {
                e.stopImmediatePropagation();
                onClose();
            } else if (e.key === 'ArrowRight') {
                go(1);
            } else if (e.key === 'ArrowLeft') {
                go(-1);
            }
        };
        window.addEventListener('keydown', onKey, true);

        return () => window.removeEventListener('keydown', onKey, true);
    }, [isOpen, go, onClose]);

    if (!isOpen) {
        return null;
    }

    const navButton =
        'absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-2xl text-white backdrop-blur hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

    return createPortal(
        <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 pb-safe"
            role="dialog"
            aria-modal="true"
            aria-label={`${alt} viewer`}
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
            onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
                if (touchStartX.current === null) {
                    return;
                }
                const delta = e.changedTouches[0].clientX - touchStartX.current;
                touchStartX.current = null;
                if (Math.abs(delta) > 50) {
                    go(delta < 0 ? 1 : -1);
                }
            }}
        >
            <button
                ref={closeRef}
                type="button"
                className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xl text-white backdrop-blur hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                onClick={onClose}
                aria-label="Close image viewer"
            >
                ✕
            </button>

            {count > 1 ? (
                <>
                    <button type="button" className={`${navButton} left-3`} onClick={() => go(-1)} aria-label="Previous image">
                        ‹
                    </button>
                    <button type="button" className={`${navButton} right-3`} onClick={() => go(1)} aria-label="Next image">
                        ›
                    </button>
                </>
            ) : null}

            <img
                src={images[index]}
                alt={`${alt} ${index + 1} of ${count}`}
                className="max-h-[88dvh] max-w-full select-none rounded-lg object-contain shadow-2xl"
                draggable={false}
            />

            {count > 1 ? (
                <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {index + 1} / {count}
                </p>
            ) : null}
        </div>,
        document.body,
    );
}
