const flows = ['Value', 'Energy', 'Work'];

const germanPatterns = {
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
  },
};
const germanCorners = {
  Value: ['Das Kundenziel gibt Orientierung. Ohne tragbare Belastung und ohne funktionierende Umsetzung könnte der Bedarf trotzdem unerfüllt bleiben.', 'Welches kleine Ergebnis lässt sich mit realistischer Kapazität bis zur Nutzung bringen?'],
  Energy: ['Die Beteiligten bringen Kraft und Initiative mit. Ohne gemeinsames Kundenziel und einen Weg zur Umsetzung kann diese Energie in viele einzelne Aktivitäten zerfallen.', 'Welches Kundenproblem sollen die Beteiligten zuerst gemeinsam angehen, und wer kann den ersten Schritt freimachen?'],
  Work: ['Die Abläufe können reibungslos wirken, während der Kundennutzen unklar bleibt und die Beteiligten sich erschöpfen. Mehr Durchsatz könnte beides verschärfen.', 'Welche laufende Arbeit lässt sich stoppen, um Kapazität für ein nachweislich relevantes Kundenergebnis zu schaffen?'],
};

const englishPatterns = {
  Value: {
    edge: 'Operational',
    extreme: 'Busywork',
    constraint: 'Customer value is falling short of what the initiative could achieve.',
    readings: {
      Energy: [
        'People may have the energy to improve internal practices or keep work moving, while a pressing customer problem goes unresolved.',
        'Which customer task would become noticeably easier if the team changed one thing in the next two weeks?',
      ],
      Work: [
        'A well-coordinated delivery process can make it easier to ship more than customers need. Faster delivery can amplify the cost of a misplaced priority.',
        'Which recent release changed what customers do, and what does that tell us we could stop doing?',
      ],
      tied: [
        'Smooth collaboration and a sustainable pace can create a sense of progress while the benefit to customers remains unclear.',
        'What would customers miss if the next planned feature were dropped?',
      ],
    },
  },
  Energy: {
    edge: 'Productive',
    extreme: 'Ruthless factory',
    constraint: 'The current strain can put delivery and its benefits at risk over time.',
    readings: {
      Value: [
        'A compelling customer goal can lead people to take on more than they can sustain. That extra effort can stay hidden in the results.',
        'When did the team last take on extra work to protect a customer outcome, and who can decide what to drop in exchange?',
      ],
      Work: [
        'Delivery can look reliable because people keep absorbing disruptions. On-time delivery can conceal the effort needed to keep it on track.',
        'Which recent delivery would have slipped if nobody had stepped in at short notice?',
      ],
      tied: [
        'Customer value and reliable delivery can conceal how much people are drawing on their reserves. Asking them to move faster could deepen the strain.',
        'How does the team meet deadlines when decisions are pending or new requests arrive at short notice?',
      ],
    },
  },
  Work: {
    edge: 'Motivated',
    extreme: 'Motivation at a standstill',
    constraint: 'Work with a clear benefit to customers is hard to bring to a deliverable state.',
    readings: {
      Value: [
        'A clear customer need can still get caught in coordination. One team may have finished its part while a dependency keeps customers from seeing the benefit.',
        'Which outcome is nearly ready, and what handoff or decision is holding it up?',
      ],
      Energy: [
        'People may put their initiative into parallel efforts when responsibilities and handoffs are unclear. That keeps the initiative busy while little reaches customers.',
        'Where are people working in parallel, and what could they finish together so customers can use it?',
      ],
      tied: [
        'Motivated teams with a clear customer goal can still get stuck on the same dependency. More effort alone may do little to shorten the wait.',
        'Which decision or dependency is blocking the most work, and who can resolve it?',
      ],
    },
  },
};
const englishCorners = {
  Value: [
    'The customer goal gives people direction. The need may remain unmet if people lack the capacity and the means to deliver.',
    'What small outcome can we deliver to customers with the capacity we actually have?',
  ],
  Energy: [
    'People have energy and take initiative. That effort may scatter across separate activities without a shared goal or a way to deliver together.',
    'Which customer problem should we tackle together first, and who can clear the way for the first step?',
  ],
  Work: [
    'Work can move smoothly while customer benefit is unclear and people become exhausted. Increasing throughput can worsen both.',
    'What can we stop doing to make room for a result that matters to customers?',
  ],
};

const german = {
  patterns: germanPatterns,
  corners: germanCorners,
  zero: ['Kein Flow', 'Aus den Bewertungen ergibt sich noch kein tragender Teil des Vorhabens. Ein einzelner Prozessschritt wäre als Erklärung zu eng.', 'Bei welcher konkreten Arbeit sind Kundenziel, Zuständigkeit oder verfügbare Kapazität zuletzt gleichzeitig unklar geworden?'],
  deep: ['Deep Flow', 'Aus Sicht der Bewertungen greifen Kundennutzen, Umsetzung und tragbare Belastung ineinander. Das Vorhaben kann liefern, ohne erkennbar auf Kosten der Beteiligten oder des Produkts zu gehen.', 'Welche Entscheidungen und Arbeitsweisen haben das zuletzt ermöglicht, und würden sie auch bei wachsender Nachfrage tragen?'],
  balanced: [
    ['Ausgewogen', 'Die Schwäche verteilt sich über alle drei Flows. Das spricht dafür, einen konkreten Arbeitsabschnitt als Ganzes zu betrachten, etwa vom Kundenbedarf bis zur Nutzung.', 'Wo bleiben Kundennutzen, Zusammenarbeit und Belastung an demselben Vorhaben hinter den Erwartungen zurück?'],
    ['Ausgewogen', 'Die drei Flows halten sich auf mittlerem Niveau die Waage. Das Vorhaben hat eine gemeinsame Basis. Ob sie trägt, zeigt sich, wenn mehrere Anforderungen gleichzeitig auf die Teams treffen.', 'Wann hat eine neue Anforderung zuletzt Entscheidungen, Lieferfähigkeit und Belastung gleichzeitig verändert?'],
    ['Ausgewogen', 'Das Vorhaben wirkt im Verhältnis von Kundennutzen, Zusammenarbeit und Belastung tragfähig. Besonders aufschlussreich ist, ob sich dieses Zusammenspiel auch unter Druck halten lässt.', 'Wo könnte die nächste Änderung zuerst Reibung oder Mehrbelastung erzeugen?'],
  ],
  edgeTitle: (edge, direction, extreme) => `${edge}-Kante${direction} · ${extreme}`,
  leanTitle: (edge, direction, slight) => `${slight ? 'Leichte Tendenz' : 'Tendenz'} zur ${edge}-Kante${direction}`,
  direction: (flow) => ` Richtung ${flow}`,
  missing: (flow) => `Der fehlende Flow of ${flow} begrenzt die Gesamtstärke.`,
  weaker: (flow, extreme) => `Der schwächere Flow of ${flow} verdient Aufmerksamkeit. Auf der Kante läge der Extremfall „${extreme}“.`,
  lowStrength: 'Auch die stärkeren Flows tragen das Vorhaben zusammen nur begrenzt.',
  highStrength: 'Die hohe Gesamtstärke gibt Spielraum, die Schwachstelle früh anzugehen.',
  cornerTitle: (flow, only) => only ? `Nur Flow of ${flow}` : `Schwerpunkt bei ${flow}`,
};

const english = {
  patterns: englishPatterns,
  corners: englishCorners,
  zero: ['No flow', 'The ratings suggest that all three flows need attention. Consider how customer goals, ownership and available capacity interact in one piece of work.', 'Where did people last struggle to identify the customer outcome, who was responsible, or which capacity was available?'],
  deep: ['Deep Flow', 'The ratings suggest that customer value, delivery and a sustainable workload reinforce one another. The initiative appears able to deliver without exhausting people or compromising the product.', 'Which decisions and ways of working made this possible, and would they hold up if demand rose?'],
  balanced: [
    ['Balanced', 'All three flows are weak. Looking at a complete piece of work, from customer need to actual use, may reveal how those difficulties are connected.', 'Where did customer impact, collaboration and workload all fall short on the same initiative?'],
    ['Balanced', 'The three flows are moderately strong. There is a foundation to build on. How well it holds becomes clearer when competing demands reach the teams at the same time.', 'When did a new request last affect decisions, the ability to deliver, and workload at the same time?'],
    ['Balanced', 'The initiative appears to balance customer value, collaboration and workload well. The next test is whether that balance holds under pressure.', 'Where might the next change create friction or add to the workload first?'],
  ],
  edgeTitle: (edge, direction, extreme) => `${edge} edge${direction} · ${extreme}`,
  leanTitle: (edge, direction, slight) => `${slight ? 'Slight lean' : 'Lean'} toward the ${edge} edge${direction}`,
  direction: (flow) => ` toward ${flow}`,
  missing: (flow) => `The missing Flow of ${flow} limits overall strength.`,
  weaker: (flow, extreme) => `The weaker Flow of ${flow} deserves a closer look. At the edge, the extreme would be “${extreme}”.`,
  lowStrength: 'The stronger flows also provide limited support overall.',
  highStrength: 'The high overall strength gives the team room to address the weakness early.',
  cornerTitle: (flow, only) => only ? `Only Flow of ${flow}` : `Concentrated toward ${flow}`,
};

export function describeFlowPattern({ averages, fq, position }, isGerman) {
  const copy = isGerman ? german : english;
  if (!position) return copy.zero;
  if (fq === 42) return copy.deep;

  const namesWith = (value) => flows.filter((_, index) => averages[index] === value);
  const highest = Math.max(...averages);
  const lowest = Math.min(...averages);
  const weakest = namesWith(lowest);
  const strongest = namesWith(highest);
  const total = averages.reduce((sum, value) => sum + value, 0);
  const spread = (highest - lowest) / total;
  if (spread === 0) return copy.balanced[fq <= 14 ? 0 : fq <= 28 ? 1 : 2];

  if (weakest.length === 1) {
    const [weakestFlow] = weakest;
    const { edge, extreme, constraint, readings } = copy.patterns[weakestFlow];
    const [reading, question] = readings[strongest.length === 1 ? strongest[0] : 'tied'];
    const direction = strongest.length === 1 ? copy.direction(strongest[0]) : '';
    const slight = lowest > 0 && spread <= 0.15;
    const title = lowest === 0
      ? copy.edgeTitle(edge, direction, extreme)
      : copy.leanTitle(edge, direction, slight);
    const framing = lowest === 0 ? copy.missing(weakestFlow) : copy.weaker(weakestFlow, extreme);
    const strength = fq <= 14 ? copy.lowStrength : fq > 28 ? copy.highStrength : '';
    return [title, [slight ? '' : constraint, reading, framing, strength].filter(Boolean).join(' '), question];
  }

  const [dominant] = strongest;
  return [copy.cornerTitle(dominant, lowest === 0), ...copy.corners[dominant]];
}
