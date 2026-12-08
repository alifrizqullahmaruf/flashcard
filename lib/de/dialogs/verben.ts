import type { Dialog } from '@/lib/learn/dialog'

const verben: Dialog[] = [
  {
    title: 'Belanja bersama',
    scene: 'Lukas mengajak Sari berbelanja ke supermarket sore ini.',
    a: { name: 'Lukas', voice: 'm' },
    b: { name: 'Sari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Sari, ich muss heute noch einkaufen. Möchtest du mitkommen?', id: 'Sari, hari ini aku masih harus belanja. Kamu mau ikut?' },
      { who: 'b', text: 'Gern, aber ich kann erst um vier Uhr.', id: 'Mau, tapi aku baru bisa jam empat.' },
      { who: 'a', text: 'Kein Problem, ich warte auf dich.', id: 'Tidak masalah, aku tunggu kamu.' },
      { who: 'b', text: 'Wann schließt der Supermarkt heute?', id: 'Supermarketnya tutup jam berapa hari ini?' },
      { who: 'a', text: 'Um acht Uhr. Wir haben also genug Zeit.', id: 'Jam delapan. Jadi kita punya cukup waktu.' },
      { who: 'b', text: 'Gut. Ich glaube, ich vergesse immer etwas.', id: 'Baik. Kurasa aku selalu lupa sesuatu.' },
      { who: 'a', text: 'Dann schreiben wir eine Liste. Ich bringe einen Zettel mit.', id: 'Kalau begitu kita tulis daftar. Aku bawa kertas catatan.' },
      { who: 'b', text: 'Super! Und danach holen wir Kuchen beim Bäcker.', id: 'Asyik! Dan setelah itu kita beli kue di toko roti.' },
      { who: 'a', text: 'Gute Idee. Dann können wir bei mir sitzen und Kaffee trinken.', id: 'Ide bagus. Lalu kita bisa duduk di rumahku dan minum kopi.' },
    ],
  },
  {
    title: 'Masalah di kamar hotel',
    scene: 'Rizky menginap di hotel dan melapor ke Bu Schneider di resepsionis.',
    a: { name: 'Rizky', voice: 'm' },
    b: { name: 'Frau Schneider', voice: 'f' },
    lines: [
      { who: 'a', text: 'Guten Abend. Die Dusche in meinem Zimmer funktioniert nicht.', id: 'Selamat malam. Pancuran di kamar saya tidak berfungsi.' },
      { who: 'b', text: 'Das tut mir leid. Ich kann Ihnen ein anderes Zimmer geben.', id: 'Mohon maaf. Saya bisa memberi Anda kamar lain.' },
      { who: 'a', text: 'Danke. Wie lange dauert das?', id: 'Terima kasih. Butuh berapa lama?' },
      { who: 'b', text: 'Nur fünf Minuten. Sie dürfen gern hier warten.', id: 'Hanya lima menit. Silakan menunggu di sini.' },
      { who: 'a', text: 'Gut. Wann beginnt morgen das Frühstück?', id: 'Baik. Besok sarapan mulai jam berapa?' },
      { who: 'b', text: 'Um sieben Uhr. Das Restaurant liegt im ersten Stock.', id: 'Jam tujuh. Restorannya ada di lantai dua.' },
      { who: 'a', text: 'Ich muss morgen sehr früh aufstehen. Können Sie mich wecken?', id: 'Besok saya harus bangun pagi sekali. Bisakah Anda membangunkan saya?' },
      { who: 'b', text: 'Natürlich. Jetzt zeige ich Ihnen Ihr neues Zimmer.', id: 'Tentu saja. Sekarang saya tunjukkan kamar baru Anda.' },
      { who: 'a', text: 'Vielen Dank. Ich finde das Hotel wirklich sehr gut.', id: 'Terima kasih banyak. Menurut saya hotel ini sangat bagus.' },
    ],
  },
]

export default verben
