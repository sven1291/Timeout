(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Navigation öffnen' : 'Navigation schliessen');
      nav.classList.toggle('open', !isOpen);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Navigation öffnen');
      nav.classList.remove('open');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('planner-form');
  const result = document.getElementById('plan-result');
  const planList = document.getElementById('plan-list');
  const resetButton = document.getElementById('reset-plan');

  const activityLibrary = {
    sport: [
      { title: 'Eine neue Bewegungsrunde', detail: 'Entdecke eine passende Route in deiner Umgebung.', duration: '30–45 Min.', cost: 'kostenlos' },
      { title: 'Dein Mini-Fitnessprogramm', detail: 'Stelle dir eine kurze, leichte Bewegungspause zusammen.', duration: '20–30 Min.', cost: 'kostenlos' },
      { title: 'Eine Sportart kennenlernen', detail: 'Informiere dich über ein Probetraining in einem Verein.', duration: '45–60 Min.', cost: 'klein' },
      { title: 'Eine Sportveranstaltung besuchen', detail: 'Entdecke ein lokales Angebot und prüfe die Eintrittskosten.', duration: '60–90 Min.', cost: 'flexibel' }
    ],
    kreativ: [
      { title: 'Ein kleines Kreativprojekt', detail: 'Skizziere, bastle oder gestalte etwas Eigenes.', duration: '30–60 Min.', cost: 'kostenlos' },
      { title: 'Foto-Challenge', detail: 'Finde fünf spannende Motive in deinem Alltag.', duration: '20–40 Min.', cost: 'kostenlos' },
      { title: 'Playlist mit Stimmung', detail: 'Stelle eine Musikliste für deinen nächsten freien Nachmittag zusammen.', duration: '20–30 Min.', cost: 'kostenlos' },
      { title: 'Museum oder Ausstellung entdecken', detail: 'Suche eine Ausstellung aus, die dich neugierig macht.', duration: '60–90 Min.', cost: 'flexibel' }
    ],
    lernen: [
      { title: 'Ein Thema neu entdecken', detail: 'Schau dir ein Thema an, das dich schon länger interessiert.', duration: '25–40 Min.', cost: 'kostenlos' },
      { title: 'Wissen in kleinen Häppchen', detail: 'Lerne drei neue Dinge und notiere deinen Favoriten.', duration: '20–30 Min.', cost: 'kostenlos' },
      { title: 'Ein Buch oder Magazin entdecken', detail: 'Stöbere in der Bibliothek oder zuhause nach etwas Neuem.', duration: '30–60 Min.', cost: 'kostenlos' }
    ],
    draussen: [
      { title: 'Ein Spaziergang mit Ziel', detail: 'Wähle einen Ort, an dem du noch nie warst.', duration: '30–60 Min.', cost: 'kostenlos' },
      { title: 'Natur bewusst erleben', detail: 'Entdecke Pflanzen, Geräusche und Details unterwegs.', duration: '20–40 Min.', cost: 'kostenlos' },
      { title: 'Picknick-Pause planen', detail: 'Bereite einen kleinen Snack vor und geniesse eine Pause im Freien.', duration: '45–90 Min.', cost: 'klein' }
    ],
    freunde: [
      { title: 'Spiele-Runde organisieren', detail: 'Verabrede dich für ein Brett- oder Kartenspiel.', duration: '45–90 Min.', cost: 'kostenlos' },
      { title: 'Gemeinsame Entdeckungstour', detail: 'Sucht euch einen neuen Treffpunkt oder eine Route aus.', duration: '45–90 Min.', cost: 'kostenlos' },
      { title: 'Zusammen etwas kochen', detail: 'Probiert ein einfaches Rezept aus.', duration: '45–60 Min.', cost: 'klein' }
    ],
    entspannung: [
      { title: 'Eine bewusste Auszeit', detail: 'Mach es dir gemütlich und lies oder höre Musik.', duration: '15–30 Min.', cost: 'kostenlos' },
      { title: 'Digitaler Ruhe-Moment', detail: 'Leg das Smartphone kurz beiseite und mach etwas ganz ohne Bildschirm.', duration: '15–20 Min.', cost: 'kostenlos' },
      { title: 'Dein Wochenrückblick', detail: 'Notiere, was dir diese Woche Freude gemacht hat.', duration: '10–20 Min.', cost: 'kostenlos' }
    ]
  };

  const dayNames = ['MO', 'DI', 'MI', 'DO', 'FR'];
  const fallback = activityLibrary.entspannung;

  function chooseActivities(interests, time, budget) {
    const selected = interests.length ? interests : ['sport', 'kreativ', 'draussen'];
    const allActivities = selected.flatMap((interest) => activityLibrary[interest] || []);
    const pool = budget === 'kostenlos'
      ? allActivities.filter((activity) => activity.cost === 'kostenlos')
      : budget === 'klein'
        ? allActivities.filter((activity) => activity.cost !== 'flexibel')
        : allActivities;
    const shuffled = pool
      .map((activity) => ({ activity, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map((item) => item.activity);
    const unique = [];
    const seen = new Set();
    for (const activity of shuffled) {
      if (!seen.has(activity.title)) {
        unique.push(activity);
        seen.add(activity.title);
      }
      if (unique.length === 5) break;
    }
    while (unique.length < 5) unique.push(fallback[unique.length % fallback.length]);

    const durationByTime = {
      kurz: ['10–15 Min.', '15–20 Min.', '20–25 Min.', '15–20 Min.', '10–15 Min.'],
      mittel: ['20–30 Min.', '30–45 Min.', '25–40 Min.', '30–45 Min.', '20–30 Min.'],
      lang: ['45–60 Min.', '60–90 Min.', '45–60 Min.', '60–90 Min.', '45–60 Min.']
    };
    return unique.map((activity, index) => ({
      ...activity,
      day: dayNames[index],
      duration: durationByTime[time][index]
    }));
  }

  function renderPlan(items) {
    planList.replaceChildren();
    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'plan-row';
      const day = document.createElement('span');
      day.className = 'plan-day';
      day.textContent = item.day;
      const activity = document.createElement('span');
      activity.className = 'plan-activity';
      const title = document.createElement('strong');
      title.textContent = item.title;
      const detail = document.createElement('small');
      detail.textContent = item.detail;
      activity.append(title, detail);
      const duration = document.createElement('span');
      duration.className = 'plan-duration';
      duration.textContent = `${item.duration} · ${item.cost === 'flexibel' ? 'Eintritt' : item.cost === 'klein' ? 'kleines Budget' : 'gratis'}`;
      row.append(day, activity, duration);
      planList.append(row);
    });
  }

  if (form && result && planList) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const interests = [...form.querySelectorAll('input[name="interest"]:checked')].map((input) => input.value);
      const time = form.elements.time.value;
      const budget = form.elements.budget.value;
      renderPlan(chooseActivities(interests, time, budget));
      result.hidden = false;
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  if (resetButton && form && result) {
    resetButton.addEventListener('click', () => {
      form.reset();
      result.hidden = true;
      form.querySelector('input[name="interest"]')?.focus();
    });
  }
})();
