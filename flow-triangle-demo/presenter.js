import { createTriangleRenderer, scoreScan, triangleMarkup } from '/fq-triangle.js?v=1';

const flows = ['Value', 'Energy', 'Work'];
const dimensions = ['Einzelperson', 'Team', 'Organisation'];
const format = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
const list = new Intl.ListFormat('de-DE');
const patterns = {
  Value: {
    edge: 'Operational',
    extreme: 'Selbstbeschäftigung',
    meaning: 'Die Zusammenarbeit läuft und das Tempo ist tragbar. Für Kunden entsteht kein erkennbarer Nutzen.',
    example: 'Das Team liefert regelmäßig neue Funktionen. Kunden nutzen sie kaum, weil sie an ihrem eigentlichen Problem vorbeigehen.',
  },
  Energy: {
    edge: 'Productive',
    extreme: 'Gnadenlose Fabrik',
    meaning: 'Die Teams liefern Kundennutzen und erschöpfen sich dabei.',
    example: 'Das Team liefert ein gefragtes Produkt, hält Termine aber nur, weil es ausstehende Entscheidungen mit Überstunden auffängt.',
  },
  Work: {
    edge: 'Motivated',
    extreme: 'Motivierter Stillstand',
    meaning: 'Der Kundennutzen ist klar und die Beteiligten haben Energie. Die Umsetzung stockt.',
    example: 'Zwei motivierte Teams verfolgen ein klares Kundenziel. Die Umsetzung hängt an einer offenen Entscheidung zur gemeinsamen Schnittstelle.',
  },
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
const patternExample = document.querySelector('[data-example]');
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

function interpret({ averages, fq, position }) {
  if (!position) return ['Kein Flow', 'Alle drei Flows liegen bei null.'];
  if (fq === 42) return ['Deep Flow', 'Kundennutzen, tragbare Belastung und reibungsarme Umsetzung sind gleichzeitig voll ausgeprägt.'];

  const namesWith = (value) => flows.filter((_, index) => averages[index] === value);
  const highest = Math.max(...averages);
  const lowest = Math.min(...averages);
  const weakest = namesWith(lowest);
  const strongest = namesWith(highest);

  if (lowest === 0 && weakest.length === 2) {
    return [`Nur Flow of ${strongest[0]}`, `Der Punkt liegt in der Ecke. Flow of ${weakest[0]} und Flow of ${weakest[1]} fehlen.`];
  }
  if (lowest === 0) {
    const [missing] = weakest;
    const { edge, extreme, meaning, example } = patterns[missing];
    return [`${edge}-Kante · ${extreme}`, `Flow of ${missing} fehlt. ${meaning}`, example];
  }

  const total = averages.reduce((sum, value) => sum + value, 0);
  const spread = (highest - lowest) / total;
  if (spread <= 0.05) {
    return ['Ausgewogen', 'Der Punkt liegt in der Mitte oder nahe daran, weil die drei Flows ähnlich ausgeprägt sind.'];
  }
  if (weakest.length === 1) {
    const [weakestFlow] = weakest;
    const { edge, extreme, example } = patterns[weakestFlow];
    const label = spread <= 0.15 ? 'Leichte Tendenz' : 'Tendenz';
    return [
      `${label} zur ${edge}-Kante`,
      `Flow of ${weakestFlow} ist schwächer. Bei null wäre der Extremfall „${extreme}“ erreicht.`,
      example,
    ];
  }
  return [`Schwerpunkt bei ${strongest[0]}`, `${list.format(weakest)} sind im Verhältnis dazu schwächer ausgeprägt.`];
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
  const [title, meaning, example] = interpret(result);
  const strength = describeStrength(result.fq);
  if (patternTitle.textContent !== title) patternTitle.textContent = title;
  if (patternStrength.textContent !== strength) patternStrength.textContent = strength;
  if (patternMeaning.textContent !== meaning) patternMeaning.textContent = meaning;
  const exampleText = example ? `Mögliches Szenario – ${example}` : '';
  if (patternExample.textContent !== exampleText) patternExample.textContent = exampleText;
  patternExample.hidden = !example;
}

form.addEventListener('input', render);
form.addEventListener('reset', () => requestAnimationFrame(render));
render();
