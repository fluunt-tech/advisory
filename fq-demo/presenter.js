import { describeFlowPattern } from '/fq-pattern.js?v=2';
import { createTriangleRenderer, scoreScan, triangleMarkup } from '/fq-triangle.js?v=4';

const flows = ['Value', 'Energy', 'Work'];
const dimensions = ['Einzelperson', 'Team', 'Organisation'];
const format = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
const list = new Intl.ListFormat('de-DE');
const dimensionChecks = {
  Value: [
      'den eigenen Beitrag zu einem konkreten Kundenproblem',
      'das gemeinsame Kundenziel und das Feedback zu den zuletzt gelieferten Ergebnissen',
      'die Prioritäten des Vorhabens und die Kriterien, nach denen über Kundennutzen entschieden wird',
  ],
  Energy: [
      'Belastung, Rückhalt und den Einsatz individueller Stärken',
      'die Verteilung von Verantwortung, Konflikte und gegenseitige Unterstützung',
      'Prioritätswechsel, ausstehende Führungsentscheidungen und den Rückhalt für die Beteiligten',
  ],
  Work: [
      'Zuständigkeiten, Unterbrechungen und den Zugang zu Informationen für die eigene Arbeit',
      'laufende Arbeit, Übergaben im Team und gemeinsam getragene Entscheidungen',
      'Abhängigkeiten zwischen Teams, Freigaben und Entscheidungsbefugnisse',
  ],
};
const plot = document.querySelector('[data-chart]');
plot.innerHTML = triangleMarkup;
const renderTriangle = createTriangleRenderer(plot.querySelector('svg'));

const form = document.querySelector('.presenter-controls');
const controls = form.querySelector('[data-controls]');
const score = document.querySelector('[data-fq]');
const patternTitle = document.querySelector('[data-pattern]');
const patternStrength = document.querySelector('[data-strength]');
const patternMeaning = document.querySelector('[data-meaning]');
const patternDimensions = document.querySelector('[data-dimensions]');
const patternQuestion = document.querySelector('[data-question]');
controls.innerHTML = flows.map((flow) => `
  <fieldset class="presenter-flow" data-flow="${flow.toLowerCase()}">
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

function describeDimensions(ratings, averages) {
  const ranked = ratings.map((values, index) => ({
    values, flow: flows[index], average: averages[index], gap: Math.max(...values) - Math.min(...values),
  })).sort((a, b) => a.average - b.average || b.gap - a.gap);
  const differences = ranked.filter(({ gap }) => gap > 0);
  if (differences.length === 0) {
    if (ranked[0].average === ranked[2].average) return '';
    const focus = ranked.filter(({ average }) => average === ranked[0].average).map(({ flow }) => flow);
    return `Bei ${list.format(focus)} zeigt sich die Schwäche in allen drei Dimensionen. Prüfe, welche Rahmenbedingung sie gemeinsam beeinflussen könnte.`;
  }
  return differences.map(({ flow, values }) => {
    const lowest = Math.min(...values);
    const indices = dimensions.flatMap((_, index) => values[index] === lowest ? [index] : []);
    const behind = list.format(indices.map((index) => dimensions[index]));
    const ahead = list.format(dimensions.filter((_, index) => values[index] > lowest));
    const checks = list.format(indices.map((index) => dimensionChecks[flow][index]));
    const verb = indices.length === 1 ? 'liegt' : 'liegen';
    return `Bei ${flow} ${verb} ${behind} hinter ${ahead}. Dort lohnt sich ein Blick auf ${checks}.`;
  }).join(' ');
}

function describeStrength(fq) {
  if (fq === 0) return 'Kein sichtbarer Punkt · Gesamtstärke null';
  if (fq === 42) return 'Maximale Punktgröße · maximale Gesamtstärke';
  if (fq <= 14) return 'Kleiner Punkt · geringe Gesamtstärke';
  if (fq <= 28) return 'Mittlerer Punkt · mittlere Gesamtstärke';
  return 'Großer Punkt · hohe Gesamtstärke';
}

function render() {
  const ratings = groups.map(({ sliders }) => sliders.map((slider) => Number(slider.value)));
  const result = scoreScan(ratings, ratingCount);
  groups.forEach(({ average, values }, index) => {
    average.value = `${format.format(result.averages[index])} / 4`;
    values.forEach((value, dimension) => { value.value = ratings[index][dimension]; });
  });
  score.value = `FQ ${format.format(result.fq)} / 42`;
  renderTriangle(result);
  const zoneLabel = document.querySelector('.presenter-score span');
  zoneLabel.classList.toggle('deep-flow', result.inZone);
  patternTitle.classList.toggle('deep-flow', result.inZone);
  zoneLabel.textContent = result.inZone
    ? 'Deep-Flow-Zone erreicht' : 'Außerhalb der Zone';
  const [title, meaning, question] = describeFlowPattern(result, true);
  const strength = describeStrength(result.fq);
  const dimensionText = describeDimensions(ratings, result.averages);
  if (patternTitle.textContent !== title) patternTitle.textContent = title;
  if (patternStrength.textContent !== strength) patternStrength.textContent = strength;
  if (patternMeaning.textContent !== meaning) patternMeaning.textContent = meaning;
  if (patternDimensions.textContent !== dimensionText) patternDimensions.textContent = dimensionText;
  patternDimensions.hidden = !dimensionText;
  const questionText = `Prüffrage – ${question}`;
  if (patternQuestion.textContent !== questionText) patternQuestion.textContent = questionText;
}

form.addEventListener('input', render);
form.addEventListener('reset', () => requestAnimationFrame(render));
render();
