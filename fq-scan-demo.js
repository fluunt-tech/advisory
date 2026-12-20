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
    exampleHeading: 'Beispiel für ein Flow Pattern',
    coverage: (count) => `${count} von 27 Feldern bewertet`,
    partial: 'Die Auswertung beruht auf einer unvollständigen Einschätzung.',
    missing: 'Für den FQ braucht jeder Fluss mindestens eine Bewertung.',
    noPosition: 'Alle drei Flüsse liegen bei null. Eine relative Punktlage lässt sich daraus nicht bestimmen.',
    score: 'Demo Flow Quotient',
  } : {
    dimensions: ['Individual', 'Team', 'Organization'],
    choices: ['0 – Does not apply at all', '1 – Mostly does not apply', '2 – Partly applies', '3 – Mostly applies', '4 – Fully applies'],
    choose: 'Not rated yet',
    unknown: 'Unable to assess',
    example: 'Load sample answers',
    heading: 'Your Flow Pattern',
    exampleHeading: 'Sample Flow Pattern',
    coverage: (count) => `${count} of 27 fields rated`,
    partial: 'This result is based on a partial assessment.',
    missing: 'The FQ needs at least one rating in each flow.',
    noPosition: 'All three flows are zero, so there is no relative position to plot.',
    score: 'Demo Flow Quotient',
  };

  const interpretation = isGerman ? {
    title: 'Was zeigt der Dot?',
    close: 'Schließen',
    incomplete: (names) => `Für ${names} fehlt noch eine Bewertung. Deshalb lässt sich noch kein Dot berechnen.`,
    deepFlow: 'Der Dot liegt im Zentrum und hat seine maximale Größe. Value, Energy und Work erreichen jeweils 4 von 4. FQ 42 steht für Deep Flow.',
    balanced: 'Der Dot liegt in der Mitte, weil alle drei Flüsse gleich bewertet sind.',
    corner: (name) => `Der Dot liegt an der Ecke ${name}. Nur dieser Fluss hat einen Wert über null.`,
    edge: (name, missing) => `Der Dot liegt auf der ${name}-Kante. Der gegenüberliegende Fluss ${missing} liegt bei null.`,
    uneven: (strongest, weakest) => `Der Dot liegt außerhalb der Mitte. Die höchsten Werte entfallen auf ${strongest}, die niedrigsten auf ${weakest}.`,
    edgeMeaning: [
      'Zusammenarbeit und Energie sind vorhanden, aber der Kundennutzen bleibt in dieser Einschätzung aus.',
      'Die Umsetzung liefert Nutzen, aber für die Beteiligten fehlt die Energie, um sie zu tragen.',
      'Kundennutzen und Energie sind vorhanden, aber die Beiträge greifen in der Umsetzung nicht ineinander.',
    ],
    size: (score) => `Die Punktfläche entspricht einem Demo-FQ von ${score} von 42. Sie zeigt, wie stark die drei Flüsse insgesamt ausgeprägt sind. Ein schwacher Fluss zieht den FQ nach unten.`,
    zero: 'Der Demo-FQ beträgt 0 von 42.',
  } : {
    title: 'What does the dot show?',
    close: 'Close',
    incomplete: (names) => `There are no ratings for ${names} yet, so there is no dot to plot.`,
    deepFlow: 'The dot is centered and at its maximum size. Value, Energy and Work each score 4 out of 4. FQ 42 represents Deep Flow.',
    balanced: 'The dot is centered because all three flows have the same rating.',
    corner: (name) => `The dot is at the ${name} corner. Only this flow scores above zero.`,
    edge: (name, missing) => `The dot is on the ${name} edge. The opposite flow, ${missing}, scores zero.`,
    uneven: (strongest, weakest) => `The dot is off center because the flows are rated differently. The highest ratings are for ${strongest}, and the lowest are for ${weakest}.`,
    edgeMeaning: [
      'Collaboration and energy are present, but this assessment shows no customer value.',
      'Delivery creates customer value, but people lack the energy to sustain it.',
      'Customer value and energy are present, but contributions do not come together in delivery.',
    ],
    size: (score) => `The dot’s area represents a demo FQ of ${score} out of 42. It shows the overall strength of the three flows. A weak flow lowers the FQ.`,
    zero: 'The demo FQ is 0 out of 42.',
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

  const flows = ['Value', 'Energy', 'Work'];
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
    const flow = flows[Math.floor(index / 3)];
    const flowKey = flow.toLowerCase();
    const fieldset = document.createElement('fieldset');
    fieldset.dataset.flow = flowKey;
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
        const text = state === 'rated' ? copy.choices[Number(slider.value)] : copy.unknown;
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

      updateRating('rated', false);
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
    const raw = 42 * (total / 3 + Math.min(...averages)) / 8;
    const fq = count === 27 && raw === 42 ? 42 : Math.min(41.9, Math.round(raw * 10) / 10);
    const position = total === 0 ? null : vertices.reduce((point, vertex, index) => {
      const weight = averages[index] / total;
      return { x: point.x + weight * vertex.x, y: point.y + weight * vertex.y };
    }, { x: 0, y: 0 });

    return { averages, count, fq, position, radius: maxRadius * Math.sqrt(fq / 42) };
  }

  result.innerHTML = `
      <h3 id="fq-demo-result-title"></h3>
      <div class="fq-demo-plot">
      <svg class="fq-demo-triangle" viewBox="176 234 672 454" aria-hidden="true">
        <defs>
          <mask id="fq-demo-artwork-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="1024">
            <rect width="1024" height="1024" fill="white"/>
            <rect x="474" y="488" width="76" height="77" fill="black"/>
            <rect class="fq-demo-label-mask" x="433" y="568" width="155" height="30" fill="black"/>
          </mask>
        </defs>
        <image class="fq-demo-artwork" href="/assets/flow-triangle.webp" width="1024" height="1024" mask="url(#fq-demo-artwork-mask)"/>
        <circle class="fq-demo-reference" cx="${center.x}" cy="${center.y}" r="${maxRadius}" fill="none" stroke="#000" stroke-width="2.5" stroke-dasharray="1 4" stroke-linecap="round"/>
        <circle class="fq-demo-dot" r="0" fill="#000" visibility="hidden"/>
      </svg>
      <div class="fq-demo-values">
        <dl>${flows.map((flow) => `<div><dt>${flow}</dt><dd></dd></div>`).join('')}</dl>
        <div class="fq-demo-score"><strong></strong><span>42 = Deep Flow</span></div>
      </div>
      </div>
      <p class="fq-demo-coverage"></p>
      <p class="fq-demo-result-note"></p>
      <button type="button" class="text-link fq-demo-explain" aria-haspopup="dialog">${interpretation.title}</button>
      <dialog class="fq-demo-explanation" aria-labelledby="fq-demo-explanation-title" aria-describedby="fq-demo-explanation-text">
        <h3 id="fq-demo-explanation-title">${interpretation.title}</h3>
        <p id="fq-demo-explanation-text"></p>
        <form method="dialog"><button class="button" autofocus>${interpretation.close}</button></form>
      </dialog>
    `;
  const resultTitle = result.querySelector('h3');
  const flowValues = [...result.querySelectorAll('dd')];
  const fqText = result.querySelector('.fq-demo-score strong');
  const dot = result.querySelector('.fq-demo-dot');
  const reference = result.querySelector('.fq-demo-reference');
  const labelMask = result.querySelector('.fq-demo-label-mask');
  const coverage = result.querySelector('.fq-demo-coverage');
  const note = result.querySelector('.fq-demo-result-note');

  const dialog = result.querySelector('dialog');
  const explanation = dialog.querySelector('p');
  result.querySelector('.fq-demo-explain').addEventListener('click', () => dialog.showModal());

  function describeDot({ averages, fq, position, count }) {
    const namesWith = (value) => flows.filter((_, index) => averages[index] === value);
    if (fq === null) return interpretation.incomplete(list.format(namesWith(null)));
    if (!position) return `${copy.noPosition} ${interpretation.zero}`;
    if (fq === 42) return interpretation.deepFlow;

    const zeroFlows = namesWith(0);
    const highest = Math.max(...averages);
    const lowest = Math.min(...averages);
    let place;
    if (zeroFlows.length === 2) {
      place = interpretation.corner(namesWith(highest)[0]);
    } else if (zeroFlows.length === 1) {
      const edgesOppositeFlow = ['Operational', 'Productive', 'Motivated'];
      const opposite = averages.indexOf(0);
      place = `${interpretation.edge(edgesOppositeFlow[opposite], zeroFlows[0])} ${interpretation.edgeMeaning[opposite]}`;
    } else if (highest === lowest) {
      place = interpretation.balanced;
    } else {
      place = interpretation.uneven(list.format(namesWith(highest)), list.format(namesWith(lowest)));
    }
    const parts = [place, interpretation.size(number.format(fq))];
    if (count < 27) parts.push(copy.partial);
    return parts.join(' ');
  }

  function showResult(scan, isExample) {
    const { averages, count, fq, position, radius } = scan;
    resultTitle.textContent = isExample ? copy.exampleHeading : copy.heading;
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
    explanation.textContent = describeDot(scan);
    coverage.textContent = copy.coverage(count);
    note.textContent = fq === null ? copy.missing : !position ? copy.noPosition : count < 27 ? copy.partial : '';
  }

  function renderRatings(isExample = false) {
    const groups = [[], [], []];
    inputs.forEach((sliders, index) => {
      sliders.forEach(({ slider }) => {
        if (slider.dataset.state === 'rated') groups[Math.floor(index / 3)].push(Number(slider.value));
      });
    });
    showResult(scoreScan(groups), isExample);
  }

  example.addEventListener('click', () => {
    const sample = [
      3, 4, 3, 3, 4, 3, 3, 4, 3,
      2, 1, 2, 2, 1, 2, 1, 2, 1,
      4, 4, 3, 4, 4, 4, 4, 3, 4,
    ];
    inputs.flat().forEach((input, index) => input.loadRating(sample[index]));
    renderRatings(true);
  });
  renderRatings();
  section.hidden = false;
})();
