/**
 * IELTS accepts both British and American spelling (Cambridge GT FAQs). To check a typed
 * answer we fold both to one form: lower-case, and common US spellings mapped to UK.
 * Only safe, well-known patterns — a word that is simply misspelt still fails.
 */
const WORDS: Record<string, string> = {
  color: 'colour', favor: 'favour', favorite: 'favourite', honor: 'honour', labor: 'labour', neighbor: 'neighbour',
  neighborhood: 'neighbourhood', behavior: 'behaviour', harbor: 'harbour', humor: 'humour', rumor: 'rumour', flavor: 'flavour',
  center: 'centre', theater: 'theatre', meter: 'metre', liter: 'litre', kilometer: 'kilometre', centimeter: 'centimetre', fiber: 'fibre',
  catalog: 'catalogue', dialog: 'dialogue', program: 'programme', check: 'cheque', gray: 'grey', tire: 'tyre', pajamas: 'pyjamas',
  license: 'licence', defense: 'defence', offense: 'offence', practice: 'practise', jewelry: 'jewellery', aluminum: 'aluminium',
  enrollment: 'enrolment', enroll: 'enrol', fulfill: 'fulfil', skillful: 'skilful', installment: 'instalment', mold: 'mould',
  plow: 'plough', story: 'storey', ton: 'tonne', judgment: 'judgement', aging: 'ageing', analog: 'analogue',
}

// doubled l before -ed/-ing/-er in UK (travelled, cancelling, traveller)
const DOUBLE_L = /^(travel|cancel|label|level|model|signal|fuel|marvel|equal|counsel|quarrel|total|dial|channel|jewel|tunnel)(ed|ing|er|ers)$/

/** One word → its UK form (lower-case). */
export function toUK(word: string): string {
  let w = word.toLowerCase()
  if (WORDS[w]) return WORDS[w]
  // plural / verb forms of mapped words: colors → colours, centers → centres
  const m = /^(.*?)(s|es|ed|ing)$/.exec(w)
  if (m && WORDS[m[1]]) return WORDS[m[1]] + m[2]
  const dl = DOUBLE_L.exec(w)
  if (dl) return `${dl[1]}l${dl[2]}`
  // -ize/-ization/-yze → -ise/-isation/-yse (organize, realization, analyze)
  w = w.replace(/(?<=\w{3})iz(e|es|ed|ing|ation|ations|er|ers)$/, 'is$1').replace(/(?<=\w{2})yz(e|es|ed|ing)$/, 'ys$1')
  return w
}

/** Fold a whole answer for comparison: lower-case, UK spelling, trimmed punctuation. */
export function foldEn(s: string): string {
  return s
    .toLowerCase()
    .split(/(\s+)/)
    .map((t) => (/\s/.test(t) ? t : t.replace(/^[^\p{L}\p{N}']+|[^\p{L}\p{N}']+$/gu, '')).replace(/^[\p{L}']+$/u, (x) => toUK(x)))
    .join('')
    .trim()
}
