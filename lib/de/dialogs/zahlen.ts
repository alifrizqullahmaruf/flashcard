import type { Dialog } from '@/lib/learn/dialog'

const zahlen: Dialog[] = [
  {
    title: 'Belanja di pasar loak',
    scene: 'Budi membeli barang bekas dari Anna di pasar loak.',
    a: { name: 'Budi', voice: 'm' },
    b: { name: 'Anna', voice: 'f' },
    lines: [
      { who: 'a', text: 'Anna, wie viel kostet das Buch hier?', id: 'Anna, buku ini harganya berapa?' },
      { who: 'b', text: 'Vier Euro fünfzig. Drei Bücher kosten zwölf Euro.', id: 'Empat euro lima puluh. Tiga buku harganya dua belas euro.' },
      { who: 'a', text: 'Hm, das ist ein bisschen teuer.', id: 'Hmm, itu agak mahal.' },
      { who: 'b', text: 'Okay, für dich drei Bücher für zehn Euro.', id: 'Oke, buat kamu tiga buku sepuluh euro.' },
      { who: 'a', text: 'Gut. Und was kostet die Tasse hier?', id: 'Oke. Lalu cangkir ini berapa?' },
      { who: 'b', text: 'Nur achtzig Cent. Das ist die Hälfte vom alten Preis.', id: 'Cuma delapan puluh sen. Itu setengah dari harga lama.' },
      { who: 'a', text: 'Super, die nehme ich auch. Wie viel ist das zusammen?', id: 'Bagus, aku ambil juga. Semuanya jadi berapa?' },
      { who: 'b', text: 'Zehn Euro achtzig, bitte.', id: 'Sepuluh euro delapan puluh.' },
      { who: 'a', text: 'Moment, ich zähle mein Geld. Hier sind elf Euro.', id: 'Sebentar, aku hitung uangku. Ini sebelas euro.' },
      { who: 'b', text: 'Danke, und zwanzig Cent zurück.', id: 'Terima kasih, dan ini kembaliannya dua puluh sen.' },
    ],
  },
  {
    title: 'Check-in di hotel',
    scene: 'Bu Lestari check-in di hotel. Pak Schmidt bekerja di resepsionis.',
    a: { name: 'Frau Lestari', voice: 'f' },
    b: { name: 'Herr Schmidt', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Abend! Ich habe ein Zimmer reserviert. Mein Name ist Lestari.', id: 'Selamat malam! Saya sudah memesan kamar. Nama saya Lestari.' },
      { who: 'b', text: 'Guten Abend. Sie haben Zimmer Nummer vierzehn, im ersten Stock.', id: 'Selamat malam. Anda dapat kamar nomor empat belas, di lantai dua.' },
      { who: 'a', text: 'Danke. Wie hoch ist der Preis pro Nacht?', id: 'Terima kasih. Berapa harganya per malam?' },
      { who: 'b', text: 'Neunzig Euro mit Frühstück.', id: 'Sembilan puluh euro dengan sarapan.' },
      { who: 'a', text: 'Ich bleibe sieben Nächte. Gibt es einen Rabatt?', id: 'Saya menginap tujuh malam. Ada diskon?' },
      { who: 'b', text: 'Ja, ab der dritten Nacht zehn Prozent.', id: 'Ya, mulai malam ketiga sepuluh persen.' },
      { who: 'a', text: 'Sehr gut. Und wann gibt es Frühstück?', id: 'Bagus sekali. Lalu sarapannya jam berapa?' },
      { who: 'b', text: 'Von halb sieben bis neun Uhr.', id: 'Dari jam setengah tujuh sampai jam sembilan.' },
      { who: 'a', text: 'Und wie rufe ich die Rezeption an?', id: 'Lalu bagaimana cara menelepon resepsionis?' },
      { who: 'b', text: 'Ganz einfach, Sie wählen die Null.', id: 'Gampang sekali, Anda tekan angka nol.' },
    ],
  },
]

export default zahlen
