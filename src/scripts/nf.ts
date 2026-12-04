// 404: ortadaki dikiş ipliğinin yolları ekran genişliğine göre çizilir.
// Sol iplik soldan dalgalanarak gelir ve ortaya yakın kopar; kopuk uç aşağı sarkar (sallanan kuyruk).
// Boşluktan sonra bir düğüm atılır ve iplik sağ kenara kadar devam eder. Animasyonun kendisi CSS'te.
const box = document.querySelector<HTMLElement>('[data-nf-thread]');
if (box) {
  const svg = box.querySelector('svg')!;
  const set = (name: string, d: string) =>
    box.querySelectorAll<SVGPathElement>(`[data-nf="${name}"]`).forEach((p) => p.setAttribute('d', d));
  const tail = box.querySelector<SVGGElement>('[data-nf-tail]')!;
  const knot = box.querySelector<SVGCircleElement>('[data-nf-knot]')!;

  const draw = () => {
    const w = box.clientWidth;
    const h = box.clientHeight;
    const c = h * 0.42;
    const amp = Math.min(16, h * 0.09);
    const len = Math.max(160, w / 5);
    const y = (x: number) => c + amp * Math.sin((x / len) * Math.PI * 2);
    const wave = (a: number, b: number) => {
      let d = `M${a.toFixed(1)} ${y(a).toFixed(1)}`;
      for (let x = a + 6; x <= b; x += 6) d += ` L${x.toFixed(1)} ${y(x).toFixed(1)}`;
      return d;
    };
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

    const narrow = w < 760;
    const xe = w * (narrow ? 0.42 : 0.44); // kopma noktası
    const xs = w * (narrow ? 0.66 : 0.6); // düğüm
    const ye = y(xe);
    set('left', wave(-10, xe));
    // Kopuk uç: kısa bir kıvrımla aşağı sarkar, ucunda küçük bir ilmek
    const s = narrow ? 0.7 : 1;
    set(
      'tail',
      `M${xe} ${ye} C${xe + 34 * s} ${ye} ${xe + 46 * s} ${ye + 40 * s} ${xe + 30 * s} ${ye + 62 * s} ` +
        `C${xe + 18 * s} ${ye + 78 * s} ${xe + 34 * s} ${ye + 92 * s} ${xe + 46 * s} ${ye + 84 * s}`,
    );
    tail.style.transformOrigin = `${xe}px ${ye}px`;
    set('right', wave(xs, w + 10));
    knot.setAttribute('cx', xs.toFixed(1));
    knot.setAttribute('cy', y(xs).toFixed(1));
  };

  draw();
  let raf = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(draw);
  });
}
