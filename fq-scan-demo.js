(() => {
  const section = document.querySelector('#fq-scan-demo');
  if (!section) return;

  const isGerman = document.documentElement.lang.startsWith('de');
  const copy = isGerman ? {
    dimensions: ['Einzelperson', 'Team', 'Organisation'],
    choices: ['0 – Trifft gar nicht zu', '1 – Trifft eher nicht zu', '2 – Trifft teilweise zu', '3 – Trifft überwiegend zu', '4 – Trifft vollständig zu'],
    choose: 'Noch nicht bewertet',
    unknown: 'Kann ich nicht beurteilen',
    example: 'Beispiel laden',
    heading: 'Dein Flow Pattern',
    startHeading: 'Startansicht',
    exampleHeading: 'Beispiel für ein Flow Pattern',
    coverage: (count) => `${count} von 27 Feldern bewertet`,
    prefilled: (count) => count === 1 ? '1 Feld mit 2 vorbelegt' : `${count} Felder mit 2 vorbelegt`,
    partial: 'Die Auswertung beruht auf einer unvollständigen Einschätzung.',
    missing: 'Für den FQ braucht jeder Flow mindestens eine Bewertung.',
    noPosition: 'Alle drei Flows liegen bei null. Eine relative Punktlage lässt sich daraus nicht bestimmen.',
    score: 'Demo Flow Quotient',
  } : {
    dimensions: ['Individual', 'Team', 'Organization'],
    choices: ['0 – Does not apply at all', '1 – Mostly does not apply', '2 – Partly applies', '3 – Mostly applies', '4 – Fully applies'],
    choose: 'Not rated yet',
    unknown: 'Unable to assess',
    example: 'Load sample answers',
    heading: 'Your Flow Pattern',
    startHeading: 'Starting view',
    exampleHeading: 'Sample Flow Pattern',
    coverage: (count) => `${count} of 27 fields rated`,
    prefilled: (count) => count === 1 ? '1 field preset to 2' : `${count} fields preset to 2`,
    partial: 'This result is based on a partial assessment.',
    missing: 'The FQ needs at least one rating in each flow.',
    noPosition: 'All three flows are zero, so there is no relative position to plot.',
    score: 'Demo Flow Quotient',
  };

  const assessment = isGerman ? {
    title: 'Ergebnis einschätzen',
    close: 'Schließen',
    dimensions: 'Einordnung nach Dimension',
    matrix: 'Flows und Dimensionen (0–4)',
    flow: 'Flow',
    flowAverage: 'Durchschnitt je Flow',
    dimensionAverage: 'Durchschnitt je Dimension',
    unrated: '– = keine Bewertung',
    investigate: 'Ansatzpunkt für die FQ Lens',
    incomplete: (names) => `Für ${names} fehlen Bewertungen. Ein Gesamtbild ist noch nicht möglich.`,
    deepFlow: 'Flow of Value, Flow of Energy und Flow of Work sind durchgängig stark bewertet. In dieser Einschätzung entspricht das Deep Flow mit FQ 42.',
    balanced: 'Flow of Value, Flow of Energy und Flow of Work sind insgesamt ausgewogen.',
    slightLean: (name, weaker, others) => `Tendiert leicht zu ${name}. Der ${weaker} liegt knapp unter ${others}.`,
    lean: (name, weaker, others) => `Tendiert zu ${name}. Der ${weaker} ist schwächer bewertet als ${others}.`,
    corner: (name) => `Nur der ${name} ist ausgeprägt. Die beiden anderen Flows liegen bei null.`,
    edge: (name, missing) => `Das Ergebnis zeigt das Muster ${name}. Der ${missing} liegt bei null.`,
    uneven: (strongest, weakest) => `Die höchsten Bewertungen entfallen auf ${strongest}, die niedrigsten auf ${weakest}. Das zeigt, welcher Flow im Verhältnis zu den anderen zurückbleibt.`,
    edgeMeaning: [
      'Zusammenarbeit und Energie sind vorhanden, aber der Kundennutzen bleibt in dieser Einschätzung aus.',
      'Die Umsetzung liefert Nutzen, aber für die Beteiligten fehlt die Energie, um sie zu tragen.',
      'Kundennutzen und Energie sind vorhanden, aber die Beiträge greifen in der Umsetzung nicht ineinander.',
    ],
    score: (score) => `Der Demo-FQ liegt bei ${score} von 42.`,
    missingDimension: 'Keine Bewertung',
    dimensionScore: (score, count) => `${score} von 4 (${count} von 9 Feldern bewertet)`,
    weakestHere: (names) => `Die niedrigsten Werte in dieser Dimension entfallen auf ${names}.`,
    balanceAcross: 'Die Flows sind in dieser Dimension gleich bewertet.',
    sameRatings: 'Alle bewerteten Matrixfelder liegen gleichauf. Aus der Matrix ergibt sich keine Rangfolge.',
    tiedCells: 'Mehrere Matrixfelder teilen sich den niedrigsten Wert.',
    lowestCell: (flow, dimension, score) => `Der erste Ansatzpunkt ist ${flow} × ${dimension} mit ${score} von 4.`,
    field: (lever, score) => `Hier lohnt sich ein Blick auf ${lever} (${score} von 4).`,
    discuss: (statement) => `Besprecht anhand einer konkreten Situation, warum diese Aussage wenig Zustimmung bekommt. „${statement}“`,
    noRatedFields: 'Sobald Felder bewertet sind, kann die FQ Lens zeigen, wo sich ein genauerer Blick lohnt.',
    caution: 'Die Bewertungen zeigen, wo sich Unterschiede bemerkbar machen. Ob dort auch die Ursache liegt, lässt sich im Gespräch prüfen.',
    sample: 'Diese Einschätzung beruht auf den geladenen Beispielwerten.',
  } : {
    title: 'View assessment',
    close: 'Close',
    dimensions: 'Assessment by dimension',
    matrix: 'Flows and dimensions (0–4)',
    flow: 'Flow',
    flowAverage: 'Average by flow',
    dimensionAverage: 'Average by dimension',
    unrated: '– = no rating',
    investigate: 'Where to look with the FQ Lens',
    incomplete: (names) => `Ratings are missing for ${names}, so there is no overall assessment yet.`,
    deepFlow: 'Flow of Value, Flow of Energy and Flow of Work are all rated highly. In this assessment, that represents Deep Flow at FQ 42.',
    balanced: 'Flow of Value, Flow of Energy and Flow of Work are broadly balanced.',
    slightLean: (name, weaker, others) => `Leans slightly toward ${name}. The ${weaker} is rated slightly lower than ${others}.`,
    lean: (name, weaker, others) => `Leans toward ${name}. The ${weaker} is rated lower than ${others}.`,
    corner: (name) => `Only the ${name} is present. The other two flows score zero.`,
    edge: (name, missing) => `The result shows the ${name} pattern, with the ${missing} at zero.`,
    uneven: (strongest, weakest) => `The highest ratings are for ${strongest}, and the lowest are for ${weakest}. This shows which flow is falling behind relative to the others.`,
    edgeMeaning: [
      'Collaboration and energy are present, but this assessment shows no customer value.',
      'Delivery creates customer value, but people lack the energy to sustain it.',
      'Customer value and energy are present, but contributions do not come together in delivery.',
    ],
    score: (score) => `The demo FQ is ${score} out of 42.`,
    missingDimension: 'No ratings',
    dimensionScore: (score, count) => `${score} out of 4 (${count} of 9 fields rated)`,
    weakestHere: (names) => `The lowest ratings here are for ${names}.`,
    balanceAcross: 'The flows have equal ratings in this dimension.',
    sameRatings: 'All rated matrix cells are tied. The matrix gives no priority order.',
    tiedCells: 'Several matrix cells share the lowest score.',
    lowestCell: (flow, dimension, score) => `Start with ${flow} × ${dimension} at ${score} out of 4.`,
    field: (lever, score) => `Within this cell, look at ${lever} (${score} out of 4).`,
    discuss: (statement) => `Use a concrete situation to explore why this statement received a low rating. “${statement}”`,
    noRatedFields: 'Once fields are rated, the FQ Lens can help identify where to look more closely.',
    caution: 'The ratings show where differences appear. A conversation can help establish what is causing them.',
    sample: 'This assessment uses the loaded sample ratings.',
  };

  const levers = [
    ['Clarify Purpose',
      ['Ich kann benennen, welchen Nutzen mein Beitrag zum Produkt stiftet.', 'Wir verfolgen ein gemeinsames Ziel für den Kundennutzen.', 'Für das Vorhaben ist klar, welche Verbesserung das Produkt für seine Kunden erreichen soll.'],
      ['I can explain how my contribution benefits the product.', 'We pursue a shared customer outcome.', 'The improvement the product should deliver for customers is clear.']],
    ['Set Priorities',
      ['Ich weiß, welcher meiner Beiträge gerade Vorrang hat.', 'Wir stimmen unsere Prioritäten mit den Teams ab, von deren Arbeit wir abhängen.', 'Bei widersprüchlichen Prioritäten gibt es eine verbindliche Entscheidung darüber, was Vorrang hat.'],
      ['I know which of my contributions takes priority right now.', 'We align priorities with the teams we depend on.', 'When priorities conflict, there is a clear decision about what takes precedence.']],
    ['Enhance Adaptation',
      ['Neue Rückmeldungen zum Produkt fließen in meine laufende Arbeit ein.', 'Wir passen unseren Plan an, wenn wir Neues über den Kundenbedarf lernen.', 'Neue Erkenntnisse zum Kundennutzen können ändern, wofür im Vorhaben Kapazität bereitgestellt wird.'],
      ['I use new product feedback in my work.', 'We adapt our plan as we learn more about customer needs.', 'New evidence about customer value can change how capacity is allocated.']],
    ['Foster Ownership',
      ['Mein Entscheidungsspielraum entspricht der Verantwortung, die ich trage.', 'Verantwortung ist in unserem Team fair verteilt.', 'Entscheidungen, die mehrere Teams betreffen, werden rechtzeitig von den zuständigen Rollen getroffen.'],
      ['My decision authority matches my responsibilities.', 'Responsibility is distributed fairly in our team.', 'The people accountable for cross-team decisions make them on time.']],
    ['Enable Co-Creation',
      ['Ich hole die Sicht der Betroffenen ein, solange sich mein Vorschlag noch ändern lässt.', 'Wir sprechen Spannungen an, die unsere Zusammenarbeit beeinträchtigen.', 'Betroffene Teams können gemeinsame Entscheidungen mitgestalten, solange diese noch offen sind.'],
      ['I seek input from people affected while my proposal can still change.', 'We talk about tensions that disrupt our collaboration.', 'Affected teams can influence shared decisions while they are still open.']],
    ['Activate Strengths',
      ['Ich kann meine Stärken bei Aufgaben einsetzen, die für das Produkt wichtig sind.', 'Wir bringen die passenden Fähigkeiten zusammen, wenn wir sie brauchen.', 'Für die im Vorhaben benötigte Expertise steht ausreichend Zeit zur Verfügung.'],
      ['I use my strengths on work that matters to the product.', 'We bring the right skills together when we need them.', 'Enough time is available for the specialists the initiative needs.']],
    ['Optimize Processes',
      ['Ich mache wiederkehrende Hindernisse in meiner Arbeit sichtbar.', 'Wir arbeiten mit den beteiligten Teams daran, wiederkehrende Wartezeiten an Übergaben zu verringern.', 'Engpässe im Gesamtablauf werden über die Grenzen einzelner Teams hinweg bearbeitet.'],
      ['I make recurring obstacles in my work visible.', 'We work with the teams involved to reduce recurring waits at handoffs.', 'Bottlenecks in the overall delivery process are addressed across team boundaries.']],
    ['Refine Practices',
      ['Ich kann die für meinen Beitrag maßgebliche Arbeitsweise verlässlich anwenden.', 'Wir nutzen mit den beteiligten Teams gemeinsame Kriterien für Übergaben.', 'Gemeinsame Standards lassen begründete Anpassungen an die Arbeit der Teams zu.'],
      ['I can reliably use the working practice that matters to my contribution.', 'We share handoff criteria with the teams involved.', 'Shared standards allow teams to adapt their practices when there is a clear reason.']],
    ['Build Learning',
      ['Ich vergleiche die beobachtete Wirkung meiner Arbeit mit meiner Erwartung.', 'Wir erproben konkrete Verbesserungen aus der gemeinsamen Reflexion.', 'Erkenntnisse aus einem Team fließen in die Arbeitsweisen anderer beteiligter Teams ein.'],
      ['I compare what happened with what I expected my work to achieve.', 'We test improvements that come out of reflecting together.', 'Lessons from one team inform the practices of other teams involved.']],
  ];

  const flowLabels = ['Value', 'Energy', 'Work'];
  const flows = flowLabels.map((label) => `Flow of ${label}`);
  const edgesOppositeFlow = ['Operational', 'Productive', 'Motivated'];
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
  const number = new Intl.NumberFormat(isGerman ? 'de-DE' : 'en', { maximumFractionDigits: 1 });
  const list = new Intl.ListFormat(isGerman ? 'de-DE' : 'en');
  const result = section.querySelector('.fq-demo-result');
  const survey = section.querySelector('.fq-demo-questions');

  const inputs = levers.map(([lever, german, english], index) => {
    const flowIndex = Math.floor(index / 3);
    const flow = flows[flowIndex];
    const fieldset = document.createElement('fieldset');
    fieldset.dataset.flow = flowLabels[flowIndex].toLowerCase();
    const legend = document.createElement('legend');
    legend.textContent = `${flow} · ${lever}`;
    fieldset.append(legend);
    const sliders = (isGerman ? german : english).map((question, dimension) => {
      const field = document.createElement('div');
      field.className = 'fq-demo-rating';
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.id = `fq-rating-${index}-${dimension}`;
      slider.min = '0';
      slider.max = '4';
      slider.step = '1';
      slider.value = '2';

      const label = document.createElement('label');
      label.htmlFor = slider.id;
      const heading = document.createElement('strong');
      heading.textContent = copy.dimensions[dimension];
      const statement = document.createElement('span');
      statement.textContent = question;
      label.append(heading, statement);

      const marks = document.createElement('div');
      marks.className = 'fq-demo-rating-marks';
      marks.setAttribute('aria-hidden', 'true');
      for (let score = 0; score <= 4; score++) {
        const mark = document.createElement('span');
        mark.textContent = score;
        marks.append(mark);
      }

      const rating = document.createElement('span');
      rating.className = 'fq-demo-rating-value';
      rating.setAttribute('aria-hidden', 'true');

      const unknown = document.createElement('button');
      unknown.className = 'fq-demo-rating-unknown';
      unknown.type = 'button';
      unknown.textContent = copy.unknown;
      unknown.setAttribute('aria-label', `${copy.unknown} · ${copy.dimensions[dimension]} · ${lever}`);

      function updateRating(state, refresh = true) {
        slider.dataset.state = state;
        const text = state === 'unknown' ? copy.unknown : copy.choices[Number(slider.value)];
        slider.setAttribute('aria-valuetext', text);
        unknown.setAttribute('aria-pressed', String(state === 'unknown'));
        rating.textContent = text;
        if (refresh) renderRatings();
      }

      slider.addEventListener('input', () => updateRating('rated'));
      slider.addEventListener('pointerup', () => updateRating('rated'));
      slider.addEventListener('keydown', (event) => {
        if (event.key === ' ' || event.key === 'Enter') {
          event.preventDefault();
          updateRating('rated');
        }
      });
      slider.addEventListener('keyup', (event) => {
        if (['Home', 'End', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
          updateRating('rated');
        }
      });
      unknown.addEventListener('click', () => {
        updateRating(slider.dataset.state === 'unknown' ? 'rated' : 'unknown');
      });

      const track = document.createElement('div');
      track.className = 'fq-demo-rating-track';
      const gestureTarget = document.createElement('span');
      gestureTarget.className = 'fq-demo-rating-gesture';
      gestureTarget.setAttribute('aria-hidden', 'true');
      track.append(slider, gestureTarget);

      let gesture;
      function setRatingFromPointer(clientX) {
        const { left, width } = gestureTarget.getBoundingClientRect();
        // Keep the first and last steps reachable just inside the ends of the track.
        const inset = 8;
        const fraction = Math.max(0, Math.min(1, (clientX - left - inset) / (width - 2 * inset)));
        const value = String(Math.round(fraction * Number(slider.max)));
        if (slider.value !== value || slider.dataset.state !== 'rated') {
          slider.value = value;
          updateRating('rated');
        }
      }

      gestureTarget.addEventListener('pointerdown', (event) => {
        if (!event.isPrimary || event.button !== 0) return;
        const isTouch = event.pointerType === 'touch';
        gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, sliding: !isTouch };
        gestureTarget.setPointerCapture(event.pointerId);
        if (!isTouch) {
          slider.focus({ preventScroll: true });
          setRatingFromPointer(event.clientX);
        }
      });
      gestureTarget.addEventListener('pointermove', (event) => {
        if (gesture?.id !== event.pointerId) return;
        if (!gesture.sliding) {
          const horizontal = Math.abs(event.clientX - gesture.x);
          const vertical = Math.abs(event.clientY - gesture.y);
          if (vertical >= 10 && vertical >= horizontal) {
            gesture = null;
            return;
          }
          if (horizontal < 10 || horizontal <= vertical) return;
          gesture.sliding = true;
        }
        setRatingFromPointer(event.clientX);
      });
      gestureTarget.addEventListener('lostpointercapture', () => { gesture = null; });

      updateRating('default', false);
      field.append(label, track, marks, rating, unknown);
      fieldset.append(field);
      return {
        slider,
        loadRating(value) {
          slider.value = String(value);
          updateRating('rated', false);
        },
      };
    });
    survey.append(fieldset);
    return sliders;
  });
  const example = section.querySelector('.fq-demo-example');
  example.textContent = copy.example;
  function scoreScan(ratings) {
    const averages = ratings.map((group) => group.length
      ? group.reduce((sum, score) => sum + score, 0) / group.length
      : null);
    const count = ratings.reduce((sum, group) => sum + group.length, 0);
    if (averages.includes(null)) return { averages, count, fq: null, position: null };

    const total = averages.reduce((sum, average) => sum + average, 0);
    const weakest = Math.min(...averages);
    const raw = 42 * (total / 3 + weakest) / 8;
    const fq = count === 27 && raw === 42 ? 42 : Math.min(41.9, Math.round(raw * 10) / 10);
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

    return { averages, count, fq, position, radius: maxRadius * Math.sqrt(fq / 42) };
  }

  result.innerHTML = `
      <h3 id="fq-demo-result-title"></h3>
      <div class="fq-demo-plot">
      <img class="fq-demo-triangle" src="/assets/flow-intelligence-web/fq-scan-startansicht.png" width="1024" height="692" alt="" hidden>
      <svg class="fq-demo-triangle" viewBox="176 234 672 454" aria-hidden="true">
        <defs>
          <mask id="fq-demo-artwork-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">
            <rect width="1024" height="1024" fill="white"/>
            <rect x="474" y="488" width="76" height="77" fill="black"/>
            <rect class="fq-demo-label-mask" x="433" y="568" width="155" height="30" fill="black"/>
          </mask>
        </defs>
        <image class="fq-demo-artwork" href="/assets/flow-triangle-transparent.png" width="1024" height="1024" mask="url(#fq-demo-artwork-mask)"/>
        <circle class="fq-demo-reference" cx="${center.x}" cy="${center.y}" r="${maxRadius}" fill="none" stroke="#000" stroke-width="2.5" stroke-dasharray="1 4" stroke-linecap="round"/>
        <circle class="fq-demo-dot" r="0" fill="#000" visibility="hidden"/>
      </svg>
      <div class="fq-demo-values">
        <dl>${flowLabels.map((label) => `<div><dt>${label}</dt><dd></dd></div>`).join('')}</dl>
        <div class="fq-demo-score"><strong></strong><span>42 = Deep Flow</span></div>
      </div>
      </div>
      <p class="fq-demo-coverage"></p>
      <p class="fq-demo-result-note"></p>
      <button type="button" class="text-link fq-demo-explain" aria-haspopup="dialog">${assessment.title}</button>
      <dialog class="fq-demo-explanation" aria-labelledby="fq-demo-explanation-title" aria-describedby="fq-demo-explanation-text">
        <h3 id="fq-demo-explanation-title">${assessment.title}</h3>
        <p id="fq-demo-explanation-text"></p>
        <table class="fq-demo-matrix" aria-describedby="fq-demo-matrix-note">
          <caption>${assessment.matrix}</caption>
          <thead>
            <tr>
              <th scope="col">${assessment.flow}</th>
              ${copy.dimensions.map((name) => `<th scope="col">${name}</th>`).join('')}
              <th scope="col" aria-label="${assessment.flowAverage}">Ø</th>
            </tr>
          </thead>
          <tbody></tbody>
          <tfoot>
            <tr>
              <th scope="row" aria-label="${assessment.dimensionAverage}">Ø</th>
              <td></td><td></td><td></td><td></td>
            </tr>
          </tfoot>
        </table>
        <p id="fq-demo-matrix-note">${assessment.unrated}</p>
        <h4>${assessment.dimensions}</h4>
        <ul class="fq-demo-dimensions"></ul>
        <h4>${assessment.investigate}</h4>
        <p class="fq-demo-next-step"></p>
        <p class="fq-demo-assessment-note"></p>
        <form method="dialog"><button class="button" autofocus>${assessment.close}</button></form>
      </dialog>
    `;
  const resultTitle = result.querySelector('h3');
  const flowValues = [...result.querySelectorAll('dd')];
  const fqText = result.querySelector('.fq-demo-score strong');
  const startingTriangle = result.querySelector('img.fq-demo-triangle');
  const interactiveTriangle = result.querySelector('svg.fq-demo-triangle');
  let isStartingView = true;

  function updateTriangle() {
    const showExport = isStartingView && startingTriangle.complete && startingTriangle.naturalWidth > 0;
    startingTriangle.hidden = !showExport;
    interactiveTriangle.toggleAttribute('hidden', showExport);
  }

  startingTriangle.addEventListener('load', updateTriangle);
  const dot = result.querySelector('.fq-demo-dot');
  const reference = result.querySelector('.fq-demo-reference');
  const labelMask = result.querySelector('.fq-demo-label-mask');
  const coverage = result.querySelector('.fq-demo-coverage');
  const note = result.querySelector('.fq-demo-result-note');

  const dialog = result.querySelector('dialog');
  const explanation = dialog.querySelector('p');
  result.querySelector('.fq-demo-explain').addEventListener('click', () => dialog.showModal());

  const matrixBody = dialog.querySelector('.fq-demo-matrix tbody');
  const matrixTotals = [...dialog.querySelectorAll('.fq-demo-matrix tfoot td')];
  const dimensionSummary = dialog.querySelector('.fq-demo-dimensions');
  const nextStep = dialog.querySelector('.fq-demo-next-step');
  const assessmentNote = dialog.querySelector('.fq-demo-assessment-note');

  function describePattern({ averages, fq, position }) {
    const namesWith = (value) => flows.filter((_, index) => averages[index] === value);
    if (fq === null) return assessment.incomplete(list.format(namesWith(null)));
    if (!position) return `${copy.noPosition} ${assessment.score(number.format(fq))}`;
    if (fq === 42) return assessment.deepFlow;

    const zeroFlows = namesWith(0);
    const highest = Math.max(...averages);
    const lowest = Math.min(...averages);
    let pattern;
    if (zeroFlows.length === 2) {
      pattern = assessment.corner(namesWith(highest)[0]);
    } else if (zeroFlows.length === 1) {
      const opposite = averages.indexOf(0);
      pattern = `${assessment.edge(edgesOppositeFlow[opposite], zeroFlows[0])} ${assessment.edgeMeaning[opposite]}`;
    } else {
      // The triangle uses relative flow weights. Use their spread to describe the lean.
      const total = averages.reduce((sum, value) => sum + value, 0);
      const spread = (highest - lowest) / total;
      const weakest = namesWith(lowest);
      if (spread <= 0.05) {
        pattern = assessment.balanced;
      } else if (weakest.length === 1) {
        const opposite = averages.indexOf(lowest);
        const others = flows.filter((_, index) => index !== opposite);
        const describeLean = spread <= 0.15 ? assessment.slightLean : assessment.lean;
        pattern = describeLean(edgesOppositeFlow[opposite], weakest[0], list.format(others));
      } else {
        pattern = assessment.uneven(list.format(namesWith(highest)), list.format(weakest));
      }
    }
    return `${pattern} ${assessment.score(number.format(fq))}`;
  }

  function mean(fields) {
    return fields.length ? fields.reduce((sum, field) => sum + field.value, 0) / fields.length : null;
  }

  function renderAssessment(scan, ratedFields, isExample) {
    const groups = copy.dimensions.map((name, dimension) => {
      const fields = ratedFields.filter((field) => field.dimension === dimension);
      const scores = flows.map((_, flow) => mean(fields.filter((field) => field.flow === flow)));
      return { name, fields, scores };
    });
    explanation.textContent = describePattern(scan);
    const display = (score) => score === null ? '–' : number.format(score);
    matrixBody.innerHTML = flowLabels.map((label, index) => `
      <tr>
        <th scope="row">${label}</th>
        ${groups.map((group) => `<td>${display(group.scores[index])}</td>`).join('')}
        <td>${display(scan.averages[index])}</td>
      </tr>
    `).join('');
    groups.forEach((group, index) => {
      matrixTotals[index].textContent = display(mean(group.fields));
    });
    dimensionSummary.replaceChildren(...groups.map(({ name, fields, scores }) => {
      const item = document.createElement('li');
      const heading = document.createElement('strong');
      heading.textContent = name;
      item.append(heading);
      if (!fields.length) {
        item.append(` · ${assessment.missingDimension}`);
        return item;
      }
      const assessed = scores.filter((score) => score !== null);
      const min = Math.min(...assessed);
      const max = Math.max(...assessed);
      const lowNames = flows.filter((_, flow) => scores[flow] === min);
      const signal = min < max ? assessment.weakestHere(list.format(lowNames))
        : assessed.length === 3 ? assessment.balanceAcross : '';
      item.append(` · ${assessment.dimensionScore(number.format(mean(fields)), fields.length)}. ${signal}`);
      return item;
    }));

    const cellScores = groups.flatMap(({ scores }) => scores).filter((score) => score !== null);
    const lowestCellScore = Math.min(...cellScores);
    const focusFields = ratedFields.filter(({ flow, dimension }) => groups[dimension].scores[flow] === lowestCellScore);
    const focus = focusFields.reduce((lowest, field) => (
      !lowest || field.value < lowest.value ? field : lowest
    ), null);
    const parts = [];
    if (!focus) {
      parts.push(assessment.noRatedFields);
    } else if (cellScores.length > 1 && cellScores.every((score) => score === lowestCellScore)) {
      parts.push(assessment.sameRatings);
    } else {
      const { flow, dimension, lever, value } = focus;
      if (cellScores.filter((score) => score === lowestCellScore).length > 1) {
        parts.push(assessment.tiedCells);
      }
      parts.push(assessment.lowestCell(flows[flow], copy.dimensions[dimension], number.format(lowestCellScore)));
      parts.push(assessment.field(lever, number.format(value)));
      parts.push(assessment.discuss(focus.statement));
    }
    nextStep.textContent = parts.join(' ');
    assessmentNote.textContent = [
      isExample ? assessment.sample : '',
      scan.defaults ? copy.prefilled(scan.defaults) + '.' : '',
      scan.count < 27 ? copy.partial : '',
      assessment.caution,
    ].filter(Boolean).join(' ');
  }

  function showResult(scan, isExample, ratedFields) {
    const { averages, count, defaults, fq, position, radius } = scan;
    const starting = defaults === 27;
    isStartingView = starting;
    updateTriangle();
    resultTitle.textContent = starting ? copy.startHeading : isExample ? copy.exampleHeading : copy.heading;
    flowValues.forEach((value, index) => {
      value.textContent = averages[index] === null ? '–' : `${number.format(averages[index])} / 4`;
    });
    fqText.textContent = fq === null ? 'FQ – / 42' : `FQ ${number.format(fq)} / 42`;
    fqText.setAttribute('aria-label', `${copy.score}: ${fq === null ? copy.choose : fqText.textContent}`);
    dot.setAttribute('visibility', position ? 'visible' : 'hidden');
    reference.setAttribute('visibility', fq === 42 ? 'hidden' : 'visible');
    labelMask.setAttribute('visibility', fq === 42 ? 'hidden' : 'visible');
    if (position) {
      dot.setAttribute('cx', position.x);
      dot.setAttribute('cy', position.y);
      dot.setAttribute('r', radius);
    }
    renderAssessment(scan, ratedFields, isExample);
    coverage.textContent = [
      starting ? '' : copy.coverage(count - defaults),
      defaults ? copy.prefilled(defaults) : '',
    ].filter(Boolean).join(' · ');
    note.textContent = fq === null ? copy.missing : !position ? copy.noPosition : count < 27 ? copy.partial : '';
  }

  function renderRatings(isExample = false) {
    const groups = [[], [], []];
    const ratedFields = [];
    let defaults = 0;
    inputs.forEach((sliders, index) => {
      const flow = Math.floor(index / 3);
      const [lever, german, english] = levers[index];
      sliders.forEach(({ slider }, dimension) => {
        if (slider.dataset.state === 'unknown') return;
        if (slider.dataset.state === 'default') defaults++;
        const value = Number(slider.value);
        groups[flow].push(value);
        ratedFields.push({ flow, dimension, lever, value, statement: (isGerman ? german : english)[dimension] });
      });
    });
    showResult({ ...scoreScan(groups), defaults }, isExample, ratedFields);
  }

  example.addEventListener('click', () => {
    const sample = [
      3, 4, 3, 3, 4, 3, 3, 4, 3,
      2, 2, 1, 2, 2, 1, 1, 1, 2,
      4, 4, 3, 4, 4, 4, 4, 3, 4,
    ];
    inputs.flat().forEach((input, index) => input.loadRating(sample[index]));
    renderRatings(true);
  });
  renderRatings();
  section.hidden = false;
})();
