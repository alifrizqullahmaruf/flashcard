import type { Dialog } from '@/lib/learn/dialog'

const kommunikation: Dialog[] = [
  {
    title: 'Mengirim paket di kantor pos',
    scene: 'Dewi ingin mengirim paket ke Indonesia. Bu Schneider melayaninya di kantor pos.',
    a: { name: 'Frau Schneider', voice: 'f' },
    b: { name: 'Dewi', voice: 'f' },
    lines: [
      { who: 'a', text: 'Guten Tag! Was kann ich für Sie tun?', id: 'Selamat siang! Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Guten Tag. Ich möchte dieses Paket nach Indonesien schicken.', id: 'Selamat siang. Saya ingin mengirim paket ini ke Indonesia.' },
      { who: 'a', text: 'Gern. Sie müssen bitte dieses Formular ausfüllen.', id: 'Baik. Anda perlu mengisi formulir ini.' },
      { who: 'b', text: 'Muss ich hier den Absender und den Empfänger schreiben?', id: 'Apakah saya harus menulis pengirim dan penerima di sini?' },
      { who: 'a', text: 'Ja, genau. Und unten brauche ich Ihre Unterschrift.', id: 'Ya, betul. Dan di bawah saya perlu tanda tangan Anda.' },
      { who: 'b', text: 'Moment, bitte. So, ich unterschreibe hier.', id: 'Sebentar, ya. Nah, saya tanda tangan di sini.' },
      { who: 'a', text: 'Danke. Brauchen Sie auch Briefmarken?', id: 'Terima kasih. Apakah Anda juga perlu perangko?' },
      { who: 'b', text: 'Ja, zehn Briefmarken für Postkarten, bitte.', id: 'Ya, sepuluh perangko untuk kartu pos.' },
      { who: 'a', text: 'Gern. Die Informationen zum Paket bekommen Sie per E-Mail.', id: 'Baik. Informasi tentang paketnya akan Anda terima lewat email.' },
      { who: 'b', text: 'Wunderbar. Vielen Dank! Auf Wiedersehen.', id: 'Bagus sekali. Terima kasih banyak! Sampai jumpa.' },
    ],
  },
  {
    title: 'Handphone rusak',
    scene: 'Budi bertemu Anna di kampus dan bertanya kenapa Anna tidak bisa dihubungi.',
    a: { name: 'Budi', voice: 'm' },
    b: { name: 'Anna', voice: 'f' },
    lines: [
      { who: 'a', text: 'Hallo Anna! Ich habe dich gestern angerufen, aber es war immer besetzt.', id: 'Halo Anna! Kemarin aku meneleponmu, tapi selalu sibuk.' },
      { who: 'b', text: 'Ja, ich habe lange mit meiner Mutter telefoniert.', id: 'Iya, aku lama sekali menelepon ibuku.' },
      { who: 'a', text: 'Und heute Morgen habe ich dir eine Nachricht geschickt.', id: 'Dan tadi pagi aku mengirimimu pesan.' },
      { who: 'b', text: 'Mein Handy ist leider kaputt. Ich habe nichts bekommen.', id: 'Sayangnya handphoneku rusak. Aku tidak menerima apa-apa.' },
      { who: 'a', text: 'Schade! Ich möchte dir etwas erzählen. Ich habe einen neuen Job!', id: 'Sayang sekali! Aku mau cerita sesuatu. Aku dapat pekerjaan baru!' },
      { who: 'b', text: 'Toll! Weißt du schon, wann du beginnst?', id: 'Keren! Kamu sudah tahu kapan mulai kerja?' },
      { who: 'a', text: 'Ja, am Montag. Kennst du die Firma Müller?', id: 'Ya, hari Senin. Kamu kenal perusahaan Müller?' },
      { who: 'b', text: 'Ja, die kenne ich. Schick mir bitte die Informationen per E-Mail.', id: 'Ya, aku kenal. Tolong kirim informasinya lewat email.' },
      { who: 'a', text: 'Mache ich. Und ich warte auf deinen Anruf!', id: 'Oke. Dan aku tunggu teleponmu ya!' },
    ],
  },
]

export default kommunikation
