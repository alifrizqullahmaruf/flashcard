/**
 * Hand-picked pictures for A1 cards (reviewed, not automatic).
 *
 * Rules:
 * - Only when the picture shows the meaning itself. Abstract words, relations
 *   (Mutter, Tochter) and anything a picture could teach wrongly get nothing.
 * - Inside one topic, one picture means one word, so it can't be confused.
 * - A trailing "?" marks a pick the owner should double-check.
 *
 * Emoji are drawn with Fluent Emoji Flat (MIT); see scripts/de-visual/build.ts.
 */
export const EMOJI: Record<string, string> = {
  // person
  Europa: '🌍', Sprache: '🗣️', Geburtstag: '🎂', Ausweis: '🪪', Formular: '📋',
  Student: '🧑‍🎓', Studentin: '👩‍🎓', sprechen: '💬?', alt: '🧓?', Hallo: '👋', Tschüss: '👋', danke: '🙏',
  // formular
  männlich: '♂️', weiblich: '♀️', ankreuzen: '☑️', Kindergarten: '🧸?',
  // familie
  Kind: '🧒', Mädchen: '👧', Junge: '👦', Baby: '👶', Mann: '👨', Frau: '👩',
  Großvater: '👴', Opa: '👴', Großmutter: '👵', Oma: '👵', verheiratet: '💍?',
  // leute
  Mensch: '🧑', Damen: '🚺', Doktor: '🧑‍⚕️', Feier: '🎊', feiern: '🥳', Hochzeit: '💒', Einladung: '💌?',
  Geschenk: '🎁', Getränk: '🥤', Lied: '🎵', Disco: '🪩', grillen: '🍖?', wandern: '🥾', 'Rad fahren': '🚴',
  Glück: '🍀', glücklich: '😊', zufrieden: '😌', lachen: '😂', böse: '😠',
  // zeit
  Frühling: '🌷', Frühjahr: '🌷', Sommer: '🌻', Herbst: '🍂', Winter: '⛄', Uhr: '🕐', Morgen: '🌅',
  Abend: '🌆', Nacht: '🌙', Datum: '📅', Termin: '📆',
  // essen
  Brot: '🍞', Apfel: '🍎', Milch: '🥛', Wasser: '💧', Kaffee: '☕', Ei: '🥚', Fisch: '🐟', Kartoffel: '🥔',
  essen: '🍽️', Tee: '🍵', Saft: '🧃', Bier: '🍺', Wein: '🍷', Fleisch: '🥩', Hähnchen: '🍗', Reis: '🍚',
  Nudel: '🍝', Gemüse: '🥦?', Banane: '🍌', Orange: '🍊', Tomate: '🍅', Salat: '🥗', Suppe: '🍲', Käse: '🧀',
  Wurst: '🌭?', Butter: '🧈', Salz: '🧂', Kuchen: '🍰', Frühstück: '🥐?', Teller: '🍽️?', Rechnung: '🧾',
  lecker: '😋', kochen: '🍳', bezahlen: '💳',
  // einkaufen
  Geschäft: '🏪', Supermarkt: '🛒', Bäckerei: '🥖?', Geld: '💶', Tasche: '👜', Kleidung: '👚', Hose: '👖',
  Hemd: '👔', 'T-Shirt': '👕', Mantel: '🧥', Kleid: '👗', Schuh: '👟', einkaufen: '🛍️',
  // wohnen
  Haus: '🏠', Bad: '🛁', Toilette: '🚽', Fenster: '🪟', Tür: '🚪', Aufzug: '🛗', Wand: '🧱', Bett: '🛏️',
  Stuhl: '🪑', Sofa: '🛋️', Lampe: '💡', Schlüssel: '🔑', umziehen: '📦?', putzen: '🧽', laut: '🔊',
  // alltag
  duschen: '🚿', Dusche: '🚿', baden: '🛀', rauchen: '🚬', Zigarette: '🚬', danken: '🙏', gewinnen: '🏆',
  reparieren: '🔧', Reparatur: '🔧',
  // dinge
  Zeit: '⏰', Hilfe: '🆘', Gewicht: '⚖️', Welt: '🌍', Dorf: '🏘️', Baum: '🌳', Blume: '🌷?', Feuer: '🔥',
  Birne: '🍐', Drucker: '🖨️', drucken: '🖨️', Fax: '📠', CD: '💿',
  // stadt
  Bahnhof: '🚉', Bus: '🚌', Zug: '🚆', 'U-Bahn': '🚇', 'S-Bahn': '🚈', Straßenbahn: '🚊', Taxi: '🚕', Auto: '🚗',
  Fahrrad: '🚲', Haltestelle: '🚏', Fahrkarte: '🎫', Ticket: '🎫', Ampel: '🚦', Brücke: '🌉', Post: '📮',
  Bank: '🏦', Kino: '🍿', Museum: '🏛️', Park: '🏞️', Kirche: '⛪', Polizei: '🚓', Parkplatz: '🅿️',
  gehen: '🚶', links: '⬅️', rechts: '➡️', geradeaus: '⬆️',
  // reisen
  Urlaub: '🏝️', Hotel: '🏨', Gepäck: '🧳', Koffer: '🧳', Pass: '🛂?', Flugzeug: '✈️', Meer: '🌊',
  Strand: '🏖️', Berg: '⛰️', Foto: '📷', Stadtplan: '🗺️',
  // unterwegs
  Ankunft: '🛬', Abflug: '🛫', Autobahn: '🛣️', Lkw: '🚚', Zoll: '🛃', verboten: '🚫', Vorsicht: '⚠️',
  Achtung: '⚠️', Schild: '🪧',
  // koerper
  Gesicht: '🙂', Auge: '👁️', Ohr: '👂', Nase: '👃', Mund: '👄', Zahn: '🦷', Arm: '💪', Hand: '✋',
  Finger: '☝️', Bein: '🦵', Fuß: '🦶', Herz: '❤️', Arzt: '👨‍⚕️', Ärztin: '👩‍⚕️', Krankenhaus: '🏥',
  Medikament: '💊', Tablette: '💊', krank: '🤒', Erkältung: '🤧', müde: '🥱', schlafen: '😴',
  // arbeit
  Arbeit: '💼', Fabrik: '🏭', Computer: '💻', Koch: '🧑‍🍳', Mechaniker: '🧑‍🔧', Friseur: '💇',
  Polizist: '👮', schwer: '🏋️', leicht: '🪶',
  // schule
  Schule: '🏫', Lehrer: '👨‍🏫', Lehrerin: '👩‍🏫', Buch: '📕', Heft: '📓', Stift: '🖊️', Kugelschreiber: '🖊️',
  Bleistift: '✏️', Prüfung: '📝', lernen: '📚', schreiben: '✍️', lesen: '📖', Frage: '❓', hören: '👂',
  wiederholen: '🔁', richtig: '✅', falsch: '❌', Papier: '📄', Universität: '🎓', Buchstabe: '🔤',
  // freizeit
  Sport: '🏅', Fußball: '⚽', Ball: '🏀?', Musik: '🎶', Film: '🎬', Theater: '🎭', Party: '🎉', Spiel: '🎲',
  Zeitung: '📰', Fernseher: '📺', fernsehen: '📺', Schwimmbad: '🏊', schwimmen: '🏊', Gitarre: '🎸',
  Klavier: '🎹', Bild: '🖼️', malen: '🎨', Hund: '🐕', Katze: '🐈', tanzen: '💃', singen: '🎤', laufen: '🏃',
  // kommunikation
  Telefon: '☎️', Handy: '📱', anrufen: '📞', 'E-Mail': '📧', Brief: '✉️', Paket: '📦', Internet: '🌐',
  Gespräch: '💬', Information: 'ℹ️',
  // wetter
  Wetter: '🌦️', Sonne: '☀️', Regen: '🌧️', Schnee: '🌨️', Wind: '🌬️', Wolke: '☁️', Gewitter: '⛈️',
  Temperatur: '🌡️', regnen: '☔', schneien: '🌨️', kalt: '🥶', heiß: '🥵', sonnig: '☀️', windig: '🌬️',
  // verben
  sehen: '👀', zeigen: '👈', warten: '⏳', stehen: '🧍', waschen: '🧼', lieben: '😍?', heiraten: '💒?',
  denken: '🤔',
  // adverbien
  leise: '🤫',
  // farben (adjectives that can be drawn)
  groß: '🐘?', klein: '🐭?', schnell: '🐇?', langsam: '🐢?', sauber: '✨?', toll: '🤩?',
}

/** Colour words get a colour swatch instead of an emoji. */
export const COLOR: Record<string, string> = {
  Deutschland: 'linear-gradient(#111 0 33%,#DD0000 33% 66%,#FFCE00 66%)',
  rot: '#E53935', blau: '#1E88E5', grün: '#43A047', gelb: '#FDD835', schwarz: '#111111', weiß: '#FFFFFF',
  braun: '#795548', grau: '#9E9E9E', orange: '#FB8C00', rosa: '#F48FB1',
  bunt: 'linear-gradient(135deg,#E53935,#FDD835,#43A047,#1E88E5)',
}

/** Number words get the written number. */
export const NUMBER: Record<string, string> = {
  null: '0', eins: '1', zwei: '2', drei: '3', vier: '4', fünf: '5', sechs: '6', sieben: '7', acht: '8', neun: '9',
  zehn: '10', elf: '11', zwölf: '12', dreizehn: '13', vierzehn: '14', fünfzehn: '15', sechzehn: '16',
  siebzehn: '17', achtzehn: '18', neunzehn: '19', zwanzig: '20', einundzwanzig: '21', dreißig: '30',
  vierzig: '40', fünfzig: '50', sechzig: '60', siebzig: '70', achtzig: '80', neunzig: '90', hundert: '100',
  tausend: '1000', Million: '1 Mio.', Milliarde: '1 Mrd.', erste: '1.', zweite: '2.', dritte: '3.',
  vierte: '4.', halb: '½', Viertel: '¼', Hälfte: '½', Prozent: '%', Euro: '€', Cent: 'ct',
}
