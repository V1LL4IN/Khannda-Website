'use client';

// CustomCursor — un punto que reemplaza al cursor nativo: va pegado al mouse,
// sin lag (quickSetter, no tween), y se transforma en pill etiquetada sobre los
// elementos con data-cursor (el valor del atributo ES la etiqueta, así el
// texto es bilingüe desde el sitio que lo usa). Se oculta en pointer:coarse y
// reduced-motion por CSS (sin branch de hidratación). Montado en BaseLayout.

import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/animation/gsap';

const INTERACTIVE = 'a, button, [data-cursor], [role="button"], input, textarea, select, label';

export function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);

    useGSAP(
        () => {
            const el = dotRef.current;
            const label = labelRef.current;
            if (!el || !label) return;

            gsap.set(el, { xPercent: -50, yPercent: -50 });
            const setX = gsap.quickSetter(el, 'x', 'px');
            const setY = gsap.quickSetter(el, 'y', 'px');

            const move = (e: PointerEvent) => {
                setX(e.clientX);
                setY(e.clientY);
            };
            const over = (e: Event) => {
                const target = (e.target as Element)?.closest?.(INTERACTIVE) as HTMLElement | null;
                if (!target) {
                    el.dataset.state = '';
                    label.textContent = '';
                    return;
                }
                const text = target.getAttribute('data-cursor');
                if (text) {
                    el.dataset.state = 'label';
                    label.textContent = text;
                } else {
                    el.dataset.state = 'hover';
                    label.textContent = '';
                }
            };

            window.addEventListener('pointermove', move);
            document.addEventListener('mouseover', over);
            return () => {
                window.removeEventListener('pointermove', move);
                document.removeEventListener('mouseover', over);
            };
        },
        { scope: dotRef }
    );

    return (
        <div ref={dotRef} aria-hidden="true" className="cursor-follower" data-state="">
            <span ref={labelRef} className="cursor-follower__label" />
        </div>
    );
}

export default CustomCursor;
