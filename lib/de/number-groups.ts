import type { CardGroup } from '@/lib/learn/card-groups'

function group(slug: string, title: string, terms: string[]): CardGroup {
  return { slug, title, terms }
}

const numberRanges = [
  group('1-10', '1–10', ['eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn']),
  group('11-20', '11–20', ['elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn', 'zwanzig']),
  group('21-100', '21–100', ['einundzwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig', 'hundert']),
]

export const numberGroups: CardGroup[] = [
  { slug: '1-100', title: 'Angka 1–100', terms: numberRanges.flatMap((range) => range.terms), ranges: numberRanges },
  group('uang', 'Uang & harga', ['Euro', 'Cent', 'Preis', 'kosten', 'wie viel']),
  group('urutan', 'Urutan', ['erste', 'zweite', 'dritte', 'vierte']),
  group('besar', 'Bilangan besar', ['tausend', 'Million', 'Milliarde']),
  group('pecahan', 'Pecahan & persen', ['Hälfte', 'halb', 'Viertel', 'Prozent']),
  group('istilah', 'Nol & istilah dasar', ['null', 'Zahl', 'Nummer', 'zählen']),
]
