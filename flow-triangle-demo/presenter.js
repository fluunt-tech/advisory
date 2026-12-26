import { createTriangleRenderer, scoreScan, triangleMarkup } from '/fq-triangle.js?v=1';

const flows = ['Value', 'Energy', 'Work'];
const dimensions = ['Einzelperson', 'Team', 'Organisation'];
const format = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
const plot = document.querySelector('[data-chart]');
plot.innerHTML = triangleMarkup;
const renderTriangle = createTriangleRenderer(plot.querySelector('svg'));

const form = document.querySelector('.presenter-controls');
const controls = form.querySelector('[data-controls]');
const score = document.querySelector('[data-fq]');
controls.innerHTML = flows.map((flow) => `
  <fieldset class="presenter-flow" data-flow="${flow}">
    <legend>${flow} <output aria-live="off"></output></legend>
    <div class="presenter-ranges">
      ${dimensions.map((dimension) => `
        <label>${dimension}
          <input type="range" min="0" max="4" step="1" value="2" aria-label="${flow} – ${dimension}">
          <output aria-live="off">2</output>
        </label>
      `).join('')}
    </div>
  </fieldset>
`).join('');

const groups = [...controls.querySelectorAll('fieldset')].map((fieldset) => ({
  sliders: [...fieldset.querySelectorAll('input')],
  values: [...fieldset.querySelectorAll('label output')],
  average: fieldset.querySelector('legend output'),
}));
const ratingCount = flows.length * dimensions.length;

function render() {
  const ratings = groups.map(({ sliders }) => sliders.map((slider) => Number(slider.value)));
  const result = scoreScan(ratings, ratingCount);
  groups.forEach(({ average, values }, index) => {
    average.value = `${format.format(result.averages[index])} / 4`;
    values.forEach((value, dimension) => { value.value = ratings[index][dimension]; });
  });
  score.value = `FQ ${format.format(result.fq)} / 42`;
  renderTriangle(result);
}

form.addEventListener('input', render);
form.addEventListener('reset', () => requestAnimationFrame(render));
render();
