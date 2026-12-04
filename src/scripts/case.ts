// Vaka sayfası: sitenin tam sayfa görüntüsü, sahne boyunca kaydırdıkça tarayıcı ve telefon ekranında aşağı kayar.
// Yalnızca hareket açıkken; kapalıyken görüntüler en üstte durur. Görsel yüklenince ölçüler yenilenir.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initCase(): void {
  const stage = document.querySelector<HTMLElement>('[data-case-stage]');
  if (!stage) return;
  const imgs = Array.from(stage.querySelectorAll<HTMLImageElement>('[data-case-pan]'));
  const mm = gsap.matchMedia();
  // Masaüstünde sahne boyunca (cihazlar sabit), telefonda cihazların ekrandan geçişi boyunca kayar
  mm.add({ motion: '(prefers-reduced-motion: no-preference)', narrow: '(max-width: 760px)' }, (ctx) => {
    const { motion, narrow } = ctx.conditions as { motion: boolean; narrow: boolean };
    if (!motion) return;
    const visual = stage.querySelector<HTMLElement>('.visual') ?? stage;
    imgs.forEach((img) => {
      const screen = img.parentElement!;
      gsap.fromTo(
        img,
        { y: 0 },
        {
          y: () => Math.min(0, screen.clientHeight - img.offsetHeight),
          ease: 'none',
          scrollTrigger: {
            trigger: narrow ? visual : stage,
            start: narrow ? 'top 70%' : 'top 60%',
            end: narrow ? 'bottom 10%' : 'bottom bottom',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        },
      );
      if (!img.complete) img.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    });
  });
}
