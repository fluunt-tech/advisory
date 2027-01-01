// Coordinates from the original 1024 × 1024 triangle artwork, in flow order.
const vertices = [
  { x: 510.5, y: 302.5 },
  { x: 315, y: 641 },
  { x: 706.5, y: 641 },
];
const center = {
  x: vertices.reduce((sum, vertex) => sum + vertex.x, 0) / vertices.length,
  y: vertices.reduce((sum, vertex) => sum + vertex.y, 0) / vertices.length,
};
const maxRadius = 32;

export function scoreScan(ratings, completeCount = 27, defaults = 0) {
  const averages = ratings.map((group) => group.length
    ? group.reduce((sum, score) => sum + score, 0) / group.length
    : null);
  const count = ratings.reduce((sum, group) => sum + group.length, 0);
  // Only confirmed ratings qualify. Displayed averages and the FQ are rounded.
  const complete = count === completeCount && defaults === 0 && !averages.includes(null);
  const inZone = complete && averages.every(value => value >= 3);
  const status = { averages, count, complete, inZone };
  if (averages.includes(null)) return { ...status, fq: null, position: null };

  const total = averages.reduce((sum, average) => sum + average, 0);
  const weakest = Math.min(...averages);
  const raw = 42 * (total / 3 + weakest) / 8;
  const fq = count === completeCount && raw === 42 ? 42 : Math.min(41.9, Math.round(raw * 10) / 10);
  let position = null;
  if (total > 0) {
    // The smallest weight is 1/3 at the center and 0 on an edge.
    // Stretch the displacement from the center, with no stretch on an edge.
    const distanceFromEdge = 3 * weakest / total;
    const stretch = 1 + 0.7 * distanceFromEdge;
    position = vertices.reduce((point, vertex, index) => {
      const weight = averages[index] / total;
      return {
        x: point.x + (vertex.x - center.x) * weight * stretch,
        y: point.y + (vertex.y - center.y) * weight * stretch,
      };
    }, center);
  }

  return { ...status, fq, position, radius: maxRadius * Math.sqrt(fq / 42) };
}

export const triangleMarkup = `
<svg class="fq-demo-triangle" viewBox="176 234 672 454" aria-hidden="true">
  <defs>
    <mask id="fq-demo-artwork-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">
      <rect width="1024" height="1024" fill="white"/>
      <rect x="474" y="488" width="76" height="77" fill="black"/>
      <rect x="433" y="568" width="155" height="30" fill="black"/>
    </mask>
  </defs>
  <image class="fq-demo-artwork" href="/assets/flow-triangle-transparent.png" width="1024" height="1024" mask="url(#fq-demo-artwork-mask)"/>
  <circle class="fq-demo-reference" cx="${center.x}" cy="${center.y}" r="${maxRadius}" fill="none" stroke="#647881" stroke-width="2.5" stroke-dasharray="1 4" stroke-linecap="round"/>
  <circle class="fq-demo-dot" r="0" fill="#24282C" visibility="hidden"/>
</svg>
`;

export function createTriangleRenderer(triangle) {
  const dot = triangle.querySelector('.fq-demo-dot');
  const reference = triangle.querySelector('.fq-demo-reference');

  return ({ fq, inZone, position, radius }) => {
    dot.setAttribute('visibility', position ? 'visible' : 'hidden');
    reference.setAttribute('visibility', fq === 42 ? 'hidden' : 'visible');
    dot.setAttribute('fill', inZone ? '#135665' : '#24282C');
    if (position) {
      dot.setAttribute('cx', position.x);
      dot.setAttribute('cy', position.y);
      dot.setAttribute('r', radius);
    }
  };
}
