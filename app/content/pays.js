// Les 193 États membres de l'ONU + le Vatican, avec leur capitale.
// Format : [code, pays, capitale, note facultative]
// "skip" dans la note = pas de question sur la capitale (capitale contestée ou inexistante).

export const ATLAS = [
  {
    continent: 'Europe', id: 'eu', emoji: '🏰',
    regions: [
      {
        name: 'Europe de l’Ouest',
        fact: 'La Constitution suisse ne parle pas de « capitale » : Berne est officiellement la « ville fédérale ».',
        countries: [
          ['BE', 'Belgique', 'Bruxelles'], ['FR', 'France', 'Paris'], ['NL', 'Pays-Bas', 'Amsterdam', 'Le gouvernement et le Parlement siègent à La Haye.'],
          ['LU', 'Luxembourg', 'Luxembourg'], ['DE', 'Allemagne', 'Berlin'], ['AT', 'Autriche', 'Vienne'], ['CH', 'Suisse', 'Berne'],
          ['LI', 'Liechtenstein', 'Vaduz'], ['MC', 'Monaco', 'Monaco'], ['IE', 'Irlande', 'Dublin'], ['GB', 'Royaume-Uni', 'Londres'],
        ],
      },
      {
        name: 'Europe du Nord',
        fact: 'Reykjavik, en Islande, est la capitale d’État la plus au nord du monde.',
        countries: [
          ['DK', 'Danemark', 'Copenhague'], ['NO', 'Norvège', 'Oslo'], ['SE', 'Suède', 'Stockholm'], ['FI', 'Finlande', 'Helsinki'],
          ['IS', 'Islande', 'Reykjavik'], ['EE', 'Estonie', 'Tallinn'], ['LV', 'Lettonie', 'Riga'], ['LT', 'Lituanie', 'Vilnius'],
        ],
      },
      {
        name: 'Europe du Sud',
        fact: 'Le Vatican (0,44 km²), enclavé dans Rome, est le plus petit État du monde.',
        countries: [
          ['ES', 'Espagne', 'Madrid'], ['PT', 'Portugal', 'Lisbonne'], ['IT', 'Italie', 'Rome'], ['MT', 'Malte', 'La Valette'],
          ['SM', 'Saint-Marin', 'Saint-Marin'], ['AD', 'Andorre', 'Andorre-la-Vieille'], ['GR', 'Grèce', 'Athènes'],
          ['CY', 'Chypre', 'Nicosie'], ['VA', 'Vatican', 'Cité du Vatican'],
        ],
      },
      {
        name: 'Balkans et Europe du Sud-Est',
        fact: 'La Macédoine du Nord a pris ce nom en 2019, après un accord avec la Grèce qui mettait fin à un long conflit sur le nom « Macédoine ».',
        countries: [
          ['SI', 'Slovénie', 'Ljubljana'], ['HR', 'Croatie', 'Zagreb'], ['BA', 'Bosnie-Herzégovine', 'Sarajevo'], ['RS', 'Serbie', 'Belgrade'],
          ['ME', 'Monténégro', 'Podgorica'], ['MK', 'Macédoine du Nord', 'Skopje'], ['AL', 'Albanie', 'Tirana'],
          ['BG', 'Bulgarie', 'Sofia'], ['RO', 'Roumanie', 'Bucarest'],
        ],
      },
      {
        name: 'Europe centrale et de l’Est',
        fact: 'La Russie est le plus grand pays du monde : environ 17 millions de km², à cheval sur l’Europe et l’Asie, avec 11 fuseaux horaires.',
        countries: [
          ['PL', 'Pologne', 'Varsovie'], ['CZ', 'Tchéquie', 'Prague'], ['SK', 'Slovaquie', 'Bratislava'], ['HU', 'Hongrie', 'Budapest'],
          ['UA', 'Ukraine', 'Kiev'], ['BY', 'Biélorussie', 'Minsk'], ['MD', 'Moldavie', 'Chișinău'], ['RU', 'Russie', 'Moscou'],
        ],
      },
    ],
  },
  {
    continent: 'Asie', id: 'as', emoji: '🏯',
    regions: [
      {
        name: 'Asie de l’Est',
        fact: 'Malgré ses 5 000 km d’est en ouest, la Chine n’a qu’un seul fuseau horaire officiel, celui de Pékin.',
        countries: [
          ['CN', 'Chine', 'Pékin'], ['JP', 'Japon', 'Tokyo'], ['KR', 'Corée du Sud', 'Séoul'], ['KP', 'Corée du Nord', 'Pyongyang'],
          ['MN', 'Mongolie', 'Oulan-Bator'],
        ],
      },
      {
        name: 'Asie du Sud-Est',
        fact: 'L’Indonésie construit une nouvelle capitale, Nusantara, sur l’île de Bornéo, car Jakarta s’enfonce et est surpeuplée.',
        countries: [
          ['VN', 'Viêt Nam', 'Hanoï'], ['LA', 'Laos', 'Vientiane'], ['KH', 'Cambodge', 'Phnom Penh'], ['TH', 'Thaïlande', 'Bangkok'],
          ['MM', 'Birmanie (Myanmar)', 'Naypyidaw'], ['MY', 'Malaisie', 'Kuala Lumpur'], ['SG', 'Singapour', 'Singapour'],
          ['ID', 'Indonésie', 'Jakarta'], ['PH', 'Philippines', 'Manille'], ['BN', 'Brunei', 'Bandar Seri Begawan'], ['TL', 'Timor oriental', 'Dili'],
        ],
      },
      {
        name: 'Asie du Sud',
        fact: 'Depuis 2023, l’Inde est le pays le plus peuplé du monde, devant la Chine, avec plus de 1,4 milliard d’habitants.',
        countries: [
          ['IN', 'Inde', 'New Delhi'], ['PK', 'Pakistan', 'Islamabad'], ['BD', 'Bangladesh', 'Dacca'],
          ['LK', 'Sri Lanka', 'Sri Jayawardenepura Kotte', 'Colombo reste la plus grande ville et le centre économique.'],
          ['NP', 'Népal', 'Katmandou'], ['BT', 'Bhoutan', 'Thimphou'], ['MV', 'Maldives', 'Malé'], ['AF', 'Afghanistan', 'Kaboul'],
        ],
      },
      {
        name: 'Asie centrale',
        fact: 'Le Kazakhstan est le plus grand pays du monde sans accès à la mer.',
        countries: [
          ['KZ', 'Kazakhstan', 'Astana'], ['UZ', 'Ouzbékistan', 'Tachkent'], ['TM', 'Turkménistan', 'Achgabat'],
          ['KG', 'Kirghizistan', 'Bichkek'], ['TJ', 'Tadjikistan', 'Douchanbé'],
        ],
      },
      {
        name: 'Moyen-Orient et Caucase',
        fact: 'Le statut de Jérusalem est contesté : Israël la considère comme sa capitale, mais la plupart des pays gardent leur ambassade à Tel-Aviv.',
        countries: [
          ['TR', 'Turquie', 'Ankara'], ['IR', 'Iran', 'Téhéran'], ['IQ', 'Irak', 'Bagdad'], ['SY', 'Syrie', 'Damas'],
          ['LB', 'Liban', 'Beyrouth'], ['IL', 'Israël', 'Jérusalem', 'skip'], ['JO', 'Jordanie', 'Amman'],
          ['SA', 'Arabie saoudite', 'Riyad'], ['YE', 'Yémen', 'Sanaa'], ['OM', 'Oman', 'Mascate'],
          ['AE', 'Émirats arabes unis', 'Abou Dabi'], ['QA', 'Qatar', 'Doha'], ['BH', 'Bahreïn', 'Manama'], ['KW', 'Koweït', 'Koweït'],
          ['GE', 'Géorgie', 'Tbilissi'], ['AM', 'Arménie', 'Erevan'], ['AZ', 'Azerbaïdjan', 'Bakou'],
        ],
      },
    ],
  },
  {
    continent: 'Afrique', id: 'af', emoji: '🦁',
    regions: [
      {
        name: 'Afrique du Nord',
        fact: 'Depuis l’indépendance du Soudan du Sud en 2011, l’Algérie est le plus grand pays d’Afrique.',
        countries: [
          ['MA', 'Maroc', 'Rabat'], ['DZ', 'Algérie', 'Alger'], ['TN', 'Tunisie', 'Tunis'], ['LY', 'Libye', 'Tripoli'],
          ['EG', 'Égypte', 'Le Caire'], ['SD', 'Soudan', 'Khartoum'],
        ],
      },
      {
        name: 'Afrique de l’Ouest',
        fact: 'Le Nigeria est le pays le plus peuplé d’Afrique, avec plus de 200 millions d’habitants.',
        countries: [
          ['MR', 'Mauritanie', 'Nouakchott'], ['SN', 'Sénégal', 'Dakar'], ['GM', 'Gambie', 'Banjul'], ['GW', 'Guinée-Bissau', 'Bissau'],
          ['GN', 'Guinée', 'Conakry'], ['SL', 'Sierra Leone', 'Freetown'], ['LR', 'Liberia', 'Monrovia'],
          ['CI', 'Côte d’Ivoire', 'Yamoussoukro', 'Abidjan reste la plus grande ville et le centre économique.'],
          ['GH', 'Ghana', 'Accra'], ['TG', 'Togo', 'Lomé'], ['BJ', 'Bénin', 'Porto-Novo', 'Le gouvernement siège surtout à Cotonou.'],
          ['NG', 'Nigeria', 'Abuja'], ['NE', 'Niger', 'Niamey'], ['BF', 'Burkina Faso', 'Ouagadougou'], ['ML', 'Mali', 'Bamako'],
          ['CV', 'Cap-Vert', 'Praia'],
        ],
      },
      {
        name: 'Afrique centrale',
        fact: 'Kinshasa et Brazzaville, capitales des deux Congo, se font face de part et d’autre du fleuve Congo : ce sont les capitales les plus proches du monde (hors Rome et le Vatican).',
        countries: [
          ['CM', 'Cameroun', 'Yaoundé'], ['TD', 'Tchad', 'N’Djamena'], ['CF', 'Centrafrique', 'Bangui'], ['GA', 'Gabon', 'Libreville'],
          ['GQ', 'Guinée équatoriale', 'Malabo'], ['CG', 'Congo (Brazzaville)', 'Brazzaville'], ['CD', 'RD Congo', 'Kinshasa'],
          ['ST', 'Sao Tomé-et-Principe', 'Sao Tomé'], ['AO', 'Angola', 'Luanda'],
        ],
      },
      {
        name: 'Afrique de l’Est',
        fact: 'Addis-Abeba, capitale de l’Éthiopie, accueille le siège de l’Union africaine.',
        countries: [
          ['ET', 'Éthiopie', 'Addis-Abeba'], ['ER', 'Érythrée', 'Asmara'], ['DJ', 'Djibouti', 'Djibouti'], ['SO', 'Somalie', 'Mogadiscio'],
          ['KE', 'Kenya', 'Nairobi'], ['UG', 'Ouganda', 'Kampala'], ['RW', 'Rwanda', 'Kigali'],
          ['BI', 'Burundi', 'Gitega', 'Gitega est la capitale politique depuis 2019 ; Bujumbura reste la capitale économique.'],
          ['TZ', 'Tanzanie', 'Dodoma', 'Dar es Salaam reste la plus grande ville.'], ['SS', 'Soudan du Sud', 'Djouba'],
          ['SC', 'Seychelles', 'Victoria'], ['KM', 'Comores', 'Moroni'], ['MG', 'Madagascar', 'Antananarivo'], ['MU', 'Maurice', 'Port-Louis'],
          ['MW', 'Malawi', 'Lilongwe'], ['MZ', 'Mozambique', 'Maputo'], ['ZM', 'Zambie', 'Lusaka'], ['ZW', 'Zimbabwe', 'Harare'],
        ],
      },
      {
        name: 'Afrique australe',
        fact: 'L’Afrique du Sud a trois capitales : Pretoria (gouvernement), Le Cap (Parlement) et Bloemfontein (justice).',
        countries: [
          ['ZA', 'Afrique du Sud', 'Pretoria', 'Le Cap (Parlement) et Bloemfontein (justice) sont aussi des capitales.'],
          ['NA', 'Namibie', 'Windhoek'], ['BW', 'Botswana', 'Gaborone'], ['LS', 'Lesotho', 'Maseru'], ['SZ', 'Eswatini', 'Mbabane'],
        ],
      },
    ],
  },
  {
    continent: 'Amériques', id: 'am', emoji: '🗽',
    regions: [
      {
        name: 'Amérique du Nord',
        fact: 'Le Canada est le deuxième plus grand pays du monde, après la Russie.',
        countries: [['CA', 'Canada', 'Ottawa'], ['US', 'États-Unis', 'Washington'], ['MX', 'Mexique', 'Mexico']],
      },
      {
        name: 'Amérique centrale',
        fact: 'Le canal de Panama, ouvert en 1914, relie l’océan Atlantique à l’océan Pacifique.',
        countries: [
          ['GT', 'Guatemala', 'Guatemala'], ['BZ', 'Belize', 'Belmopan'], ['HN', 'Honduras', 'Tegucigalpa'], ['SV', 'Salvador', 'San Salvador'],
          ['NI', 'Nicaragua', 'Managua'], ['CR', 'Costa Rica', 'San José'], ['PA', 'Panama', 'Panama'],
        ],
      },
      {
        name: 'Caraïbes',
        fact: 'Haïti est devenu en 1804 la première république noire indépendante, après une révolte d’esclaves.',
        countries: [
          ['CU', 'Cuba', 'La Havane'], ['JM', 'Jamaïque', 'Kingston'], ['HT', 'Haïti', 'Port-au-Prince'],
          ['DO', 'République dominicaine', 'Saint-Domingue'], ['BS', 'Bahamas', 'Nassau'], ['TT', 'Trinité-et-Tobago', 'Port-d’Espagne'],
          ['BB', 'Barbade', 'Bridgetown'], ['LC', 'Sainte-Lucie', 'Castries'], ['VC', 'Saint-Vincent-et-les-Grenadines', 'Kingstown'],
          ['GD', 'Grenade', 'Saint-Georges'], ['AG', 'Antigua-et-Barbuda', 'Saint John’s'], ['DM', 'Dominique', 'Roseau'],
          ['KN', 'Saint-Christophe-et-Niévès', 'Basseterre'],
        ],
      },
      {
        name: 'Amérique du Sud',
        fact: 'Brasília a été construite de toutes pièces et inaugurée en 1960 pour remplacer Rio de Janeiro comme capitale du Brésil.',
        countries: [
          ['BR', 'Brésil', 'Brasília'], ['AR', 'Argentine', 'Buenos Aires'], ['CL', 'Chili', 'Santiago'], ['PE', 'Pérou', 'Lima'],
          ['CO', 'Colombie', 'Bogota'], ['VE', 'Venezuela', 'Caracas'], ['EC', 'Équateur', 'Quito'],
          ['BO', 'Bolivie', 'Sucre', 'La Paz est le siège du gouvernement.'], ['PY', 'Paraguay', 'Asuncion'], ['UY', 'Uruguay', 'Montevideo'],
          ['GY', 'Guyana', 'Georgetown'], ['SR', 'Suriname', 'Paramaribo'],
        ],
      },
    ],
  },
  {
    continent: 'Océanie', id: 'oc', emoji: '🏝️',
    regions: [
      {
        name: 'Océanie',
        fact: 'Le Tuvalu, menacé par la montée des océans, ne dépasse pas 5 mètres d’altitude.',
        countries: [
          ['AU', 'Australie', 'Canberra'], ['NZ', 'Nouvelle-Zélande', 'Wellington'], ['PG', 'Papouasie-Nouvelle-Guinée', 'Port Moresby'],
          ['FJ', 'Fidji', 'Suva'], ['SB', 'Îles Salomon', 'Honiara'], ['VU', 'Vanuatu', 'Port-Vila'], ['WS', 'Samoa', 'Apia'],
          ['TO', 'Tonga', 'Nuku’alofa'], ['KI', 'Kiribati', 'Tarawa-Sud'], ['TV', 'Tuvalu', 'Funafuti'],
          ['NR', 'Nauru', 'Yaren', 'skip'], ['PW', 'Palaos', 'Ngerulmud'], ['FM', 'Micronésie', 'Palikir'], ['MH', 'Îles Marshall', 'Majuro'],
        ],
      },
    ],
  },
];

// Générateur pseudo-aléatoire stable : les mêmes mauvaises réponses à chaque chargement.
function rng(seed) {
  let x = seed;
  return () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; };
}
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 2147483647, 7);

function pick(pool, n, exclude, r) {
  const out = [];
  const c = pool.filter((x) => !exclude.includes(x));
  while (out.length < n && c.length) out.push(c.splice(Math.floor(r() * c.length), 1)[0]);
  return out;
}

const DE = { Europe: 'd’Europe', Asie: 'd’Asie', Afrique: 'd’Afrique', Amériques: 'des Amériques', Océanie: 'd’Océanie' };

// Construit un module de parcours pour un continent : une leçon par région, et des questions sur les capitales.
export function atlasModule(cont) {
  const all = cont.regions.flatMap((r) => r.countries);
  const capitals = all.map((c) => c[2]);
  const names = all.map((c) => c[1]);
  const quiz = [];
  all.forEach(([code, pays, cap, note], i) => {
    if (note === 'skip') return;
    const r = rng(hash(code));
    const x = note ? `${cap} est la capitale de ${pays}. ${note}` : undefined;
    if (i % 2 === 0) quiz.push({ id: `cap-${code}`, q: `Quelle est la capitale de ce pays : <b>${pays}</b> ?`, a: cap, w: pick(capitals, 3, [cap], r), x });
    else quiz.push({ id: `cap-${code}`, q: `<b>${cap}</b> est la capitale de quel pays ?`, a: pays, w: pick(names, 3, [pays], r), x });
  });
  const lessons = cont.regions.map((reg, i) => {
    const r = rng(hash(reg.name));
    const first = reg.countries.filter((c) => c[3] !== 'skip');
    const [code, pays, cap] = first[Math.floor(r() * first.length)];
    return {
      id: `${cont.id}l${i + 1}`,
      title: reg.name,
      cards: [
        {
          t: 'html', h: `${reg.name} · ${reg.countries.length} pays`,
          b: `<table class="tbl atlas"><thead><tr><th>Pays</th><th>Capitale</th></tr></thead><tbody>${reg.countries.map(([, p, c, n]) =>
            `<tr><td>${p}</td><td>${c}${n && n !== 'skip' ? ' <span class="muted small">*</span>' : ''}</td></tr>`).join('')}</tbody></table>
            ${reg.countries.some(([, , , n]) => n && n !== 'skip') ? `<p class="small muted">* ${reg.countries.filter(([, , , n]) => n && n !== 'skip').map(([, p, , n]) => `${p} : ${n}`).join(' ')}</p>` : ''}
            ${reg.countries.some(([, , , n]) => n === 'skip') ? `<p class="small muted">${reg.countries.filter(([, , , n]) => n === 'skip').map(([, p]) => p).join(', ')} : capitale contestée ou non officielle.</p>` : ''}`,
        },
        { t: 'check', q: `Quelle est la capitale de ce pays : <b>${pays}</b> ?`, a: cap, w: pick([...new Set(reg.countries.map((c) => c[2]).concat(capitals))], 3, [cap], r) },
        { t: 'fact', b: `<p>${reg.fact}</p>` },
      ],
    };
  });
  return {
    id: `w-${cont.id}`, emoji: cont.emoji, title: `${cont.continent} : pays et capitales`,
    summary: `Les ${all.length} pays ${DE[cont.continent]} et leurs capitales, région par région.`,
    quizCount: 15,
    lessons, quiz,
  };
}

export const COUNTRY_COUNT = ATLAS.reduce((n, c) => n + c.regions.reduce((m, r) => m + r.countries.length, 0), 0);
