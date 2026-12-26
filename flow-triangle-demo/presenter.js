import { createTriangleRenderer, scoreScan, triangleMarkup } from '/fq-triangle.js?v=1';

const flows = ['Value', 'Energy', 'Work'];
const dimensions = ['Einzelperson', 'Team', 'Organisation'];
const format = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });
const list = new Intl.ListFormat('de-DE');
const patterns = {
  Value: {
    edge: 'Operational',
    extreme: 'Selbstbeschäftigung',
    constraint: 'Der Beitrag zum Kundennutzen bleibt hinter den Möglichkeiten des Vorhabens zurück.',
    readings: {
      Energy: [
        'Die Beteiligten haben vergleichsweise viel Energie. Diese könnte in interne Verbesserungen oder gut organisierte Arbeit fließen, ohne ein drängendes Kundenproblem zu lösen.',
        'Welche Kundenaufgabe würde spürbar einfacher, wenn das Team in den nächsten zwei Wochen genau eine Sache anders anpackt?',
      ],
      Work: [
        'Die Umsetzung greift vergleichsweise gut ineinander. Dadurch kann das Vorhaben mehr liefern, als Kunden tatsächlich brauchen. Tempo verstärkt dann die Wirkung einer unpassenden Priorität.',
        'Welche zuletzt ausgelieferte Funktion hat das Verhalten von Kunden verändert? Lässt sich daran erkennen, was entfallen könnte?',
      ],
      tied: [
        'Zusammenarbeit und tragbares Tempo könnten den Eindruck von Fortschritt erzeugen, obwohl der Nutzen für Kunden offen bleibt.',
        'Was würden Kunden vermissen, wenn die nächste geplante Funktion ausfiele?',
      ],
    },
    checks: [
      'den eigenen Beitrag zu einem konkreten Kundenproblem',
      'das gemeinsame Kundenziel und das Feedback zu den zuletzt gelieferten Ergebnissen',
      'die Prioritäten des Vorhabens und die Kriterien, nach denen über Kundennutzen entschieden wird',
    ],
  },
  Energy: {
    edge: 'Productive',
    extreme: 'Gnadenlose Fabrik',
    constraint: 'Die Belastung kann die erreichten Ergebnisse auf Dauer gefährden.',
    readings: {
      Value: [
        'Ein überzeugendes Kundenziel kann Menschen dazu bringen, mehr aufzufangen, als auf Dauer tragbar ist. Diese Mehrbelastung kann im gelieferten Ergebnis unsichtbar bleiben.',
        'Wo hat das Team zuletzt aus Verantwortungsgefühl zusätzliche Arbeit übernommen, und wer kann entscheiden, was dafür entfällt?',
      ],
      Work: [
        'Eine verlässlich wirkende Umsetzung kann darauf beruhen, dass Beteiligte Störungen laufend abfangen. Pünktliche Lieferungen würden dann wenig darüber aussagen, wie viel Kraft das Vorhaben kostet.',
        'Welche Lieferung hätte sich zuletzt verspätet, wenn niemand kurzfristig eingesprungen wäre?',
      ],
      tied: [
        'Kundennutzen und Lieferfähigkeit können verdecken, dass die Beteiligten auf Reserven arbeiten. Mehr Tempo könnte die Lücke verschärfen.',
        'Wodurch hält das Team Termine ein, wenn Entscheidungen ausstehen oder kurzfristig neue Anforderungen hinzukommen?',
      ],
    },
    checks: [
      'Belastung, Rückhalt und den Einsatz individueller Stärken',
      'die Verteilung von Verantwortung, Konflikte und gegenseitige Unterstützung',
      'Prioritätswechsel, ausstehende Führungsentscheidungen und den Rückhalt für die Beteiligten',
    ],
  },
  Work: {
    edge: 'Motivated',
    extreme: 'Motivierter Stillstand',
    constraint: 'Was für Kunden sinnvoll wäre, kommt nur schwer in einen lieferbaren Zustand.',
    readings: {
      Value: [
        'Ein klarer Bedarf kann trotzdem in der Abstimmung hängen bleiben. Ein Team kann seinen Teil fertig haben, während eine Abhängigkeit verhindert, dass Kunden etwas davon haben.',
        'Welches konkrete Ergebnis ist beinahe fertig, und an welcher Übergabe oder Entscheidung hängt es?',
      ],
      Energy: [
        'Viel Initiative kann in parallele Anläufe fließen, solange Zuständigkeiten und Übergaben ungeklärt sind. Eine Zeit lang hält Engagement das Vorhaben in Bewegung, auch wenn wenig fertig wird.',
        'Woran arbeiten mehrere Beteiligte parallel, und was könnte gemeinsam bis zur Nutzung fertiggestellt werden?',
      ],
      tied: [
        'Ein plausibles Ziel und motivierte Teams können an derselben Abhängigkeit festhängen. Mehr Einsatz allein würde die Wartezeit kaum verkürzen.',
        'Welche offene Entscheidung oder Abhängigkeit blockiert am meisten Arbeit, und wer kann sie auflösen?',
      ],
    },
    checks: [
      'Zuständigkeiten, Unterbrechungen und den Zugang zu Informationen für die eigene Arbeit',
      'laufende Arbeit, Übergaben im Team und gemeinsam getragene Entscheidungen',
      'Abhängigkeiten zwischen Teams, Freigaben und Entscheidungsbefugnisse',
    ],
  },
};
const corners = {
  Value: ['Das Kundenziel gibt Orientierung. Ohne tragbare Belastung und ohne funktionierende Umsetzung könnte der Bedarf trotzdem unerfüllt bleiben.', 'Welches kleine Ergebnis lässt sich mit realistischer Kapazität bis zur Nutzung bringen?'],
  Energy: ['Die Beteiligten bringen Kraft und Initiative mit. Ohne gemeinsames Kundenziel und einen Weg zur Umsetzung kann diese Energie in viele einzelne Aktivitäten zerfallen.', 'Welches Kundenproblem sollen die Beteiligten zuerst gemeinsam angehen, und wer kann den ersten Schritt freimachen?'],
  Work: ['Die Abläufe können reibungslos wirken, während der Kundennutzen unklar bleibt und die Beteiligten sich erschöpfen. Mehr Durchsatz könnte beides verschärfen.', 'Welche laufende Arbeit lässt sich stoppen, um Kapazität für ein nachweislich relevantes Kundenergebnis zu schaffen?'],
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
  if (!position) return ['Kein Flow', 'Aus den Bewertungen ergibt sich noch kein tragender Teil des Vorhabens. Ein einzelner Prozessschritt wäre als Erklärung zu eng.', 'Bei welcher konkreten Arbeit sind Kundenziel, Zuständigkeit oder verfügbare Kapazität zuletzt gleichzeitig unklar geworden?'];
  if (fq === 42) return ['Deep Flow', 'Aus Sicht der Bewertungen greifen Kundennutzen, Umsetzung und tragbare Belastung ineinander. Das Vorhaben kann liefern, ohne erkennbar auf Kosten der Beteiligten oder des Produkts zu gehen.', 'Welche Entscheidungen und Arbeitsweisen haben das zuletzt ermöglicht, und würden sie auch bei wachsender Nachfrage tragen?'];

  const namesWith = (value) => flows.filter((_, index) => averages[index] === value);
  const highest = Math.max(...averages);
  const lowest = Math.min(...averages);
  const weakest = namesWith(lowest);
  const strongest = namesWith(highest);
  const total = averages.reduce((sum, value) => sum + value, 0);
  const spread = (highest - lowest) / total;
  if (spread === 0) {
    if (fq <= 14) return ['Ausgewogen', 'Die Schwäche verteilt sich über alle drei Flows. Das spricht dafür, einen konkreten Arbeitsabschnitt als Ganzes zu betrachten, etwa vom Kundenbedarf bis zur Nutzung.', 'Wo bleiben Kundennutzen, Zusammenarbeit und Belastung an demselben Vorhaben hinter den Erwartungen zurück?'];
    if (fq <= 28) return ['Ausgewogen', 'Die drei Flows halten sich auf mittlerem Niveau die Waage. Das Vorhaben hat eine gemeinsame Basis. Ob sie trägt, zeigt sich, wenn mehrere Anforderungen gleichzeitig auf die Teams treffen.', 'Wann hat eine neue Anforderung zuletzt Entscheidungen, Lieferfähigkeit und Belastung gleichzeitig verändert?'];
    return ['Ausgewogen', 'Das Vorhaben wirkt im Verhältnis von Kundennutzen, Zusammenarbeit und Belastung tragfähig. Besonders aufschlussreich ist, ob sich dieses Zusammenspiel auch unter Druck halten lässt.', 'Wo könnte die nächste Änderung zuerst Reibung oder Mehrbelastung erzeugen?'];
  }

  if (weakest.length === 1) {
    const [weakestFlow] = weakest;
    const { edge, extreme, constraint, readings } = patterns[weakestFlow];
    const [reading, question] = readings[strongest.length === 1 ? strongest[0] : 'tied'];
    const direction = strongest.length === 1 ? ` Richtung ${strongest[0]}` : '';
    const slight = lowest > 0 && spread <= 0.15;
    const title = lowest === 0
      ? `${edge}-Kante${direction} · ${extreme}`
      : `${slight ? 'Leichte Tendenz' : 'Tendenz'} zur ${edge}-Kante${direction}`;
    const framing = lowest === 0
      ? `Der fehlende Flow of ${weakestFlow} begrenzt die Gesamtstärke.`
      : `Der schwächere Flow of ${weakestFlow} verdient Aufmerksamkeit. Auf der Kante läge der Extremfall „${extreme}“.`;
    const strength = fq <= 14
      ? 'Auch die stärkeren Flows tragen das Vorhaben zusammen nur begrenzt.'
      : fq > 28 ? 'Die hohe Gesamtstärke gibt Spielraum, die Schwachstelle früh anzugehen.' : '';
    return [title, [slight ? '' : constraint, reading, framing, strength].filter(Boolean).join(' '), question];
  }
  const [dominant] = strongest;
  const [reading, question] = corners[dominant];
  return [
    lowest === 0 ? `Nur Flow of ${dominant}` : `Schwerpunkt bei ${dominant}`,
    reading,
    question,
  ];
}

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
    const checks = list.format(indices.map((index) => patterns[flow].checks[index]));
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
  const [title, meaning, question] = interpret(result);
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
