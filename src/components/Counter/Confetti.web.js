import { useEffect, useRef } from 'react';
import animationData from './confetti.json';

export function Confetti() {
    const container = useRef(null);

    useEffect(() => {
        let cancelled = false;
        let animation;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        import('lottie-web/build/player/lottie_light').then(({ default: lottie }) => {
            if (cancelled || !container.current) return;
            animation = lottie.loadAnimation({
                container: container.current,
                renderer: 'svg',
                loop: false,
                autoplay: true,
                animationData,
            });
        });
        return () => { cancelled = true; animation?.destroy(); };
    }, []);

    return <div ref={container} className="Counter-confetti" aria-hidden="true" />;
}
