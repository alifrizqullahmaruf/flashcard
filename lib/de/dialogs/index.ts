/**
 * Klar Deutsch dialogs per deck slug (Dialog tab on a deck page). One file per deck.
 * Audio: npx tsx scripts/de-audio/collect-dialogs.ts, then scripts/de-audio/dialog.py.
 */
import type { Dialog } from '@/lib/learn/dialog'
import person from './person'
import formular from './formular'
import familie from './familie'
import leute from './leute'
import zahlen from './zahlen'
import zeit from './zeit'
import essen from './essen'
import einkaufen from './einkaufen'
import wohnen from './wohnen'
import alltag from './alltag'
import dinge from './dinge'
import stadt from './stadt'
import reisen from './reisen'
import unterwegs from './unterwegs'
import koerper from './koerper'
import arbeit from './arbeit'
import schule from './schule'
import freizeit from './freizeit'
import kommunikation from './kommunikation'
import wetter from './wetter'
import farben from './farben'
import verben from './verben'
import adverbien from './adverbien'
import kleinwoerter from './kleinwoerter'
import pronomen from './pronomen'

export const DIALOGS: Record<string, Dialog[]> = { person, formular, familie, leute, zahlen, zeit, essen, einkaufen, wohnen, alltag, dinge, stadt, reisen, unterwegs, koerper, arbeit, schule, freizeit, kommunikation, wetter, farben, verben, adverbien, kleinwoerter, pronomen }
