export function renderRansomHtml(text: string): string {
  const boxes = ['box-black', 'box-white', 'box-red'];
  let idx = 0;
  return text
    .trim()
    .split(/\s+/)
    .map((word) => {
      const chars = [...word]
        .map((ch) => {
          const c = idx++;
          const code = ch.charCodeAt(0);
          const rot = ((c * 37 + code * 13) % 11) - 5;
          const sc = (0.95 + (((c * 17 + code) % 18) / 100)).toFixed(2);
          const box = boxes[(c + (code % 3)) % boxes.length];
          return `<span class="rt-char ${box}" style="--rot:${rot}deg; --sc:${sc};">${ch}</span>`;
        })
        .join('');
      return `<span class="rt-word" aria-hidden="true">${chars}</span>`;
    })
    .join('');
}
