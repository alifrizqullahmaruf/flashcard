import type { Dialog } from '@/lib/learn/dialog'

const leute: Dialog[] = [
  {
    title: 'Undangan pesta ulang tahun',
    scene: 'Lukas mengundang Dewi ke pesta ulang tahunnya hari Sabtu.',
    a: { name: 'Lukas', voice: 'm' },
    b: { name: 'Dewi', voice: 'f' },
    lines: [
      { who: 'a', text: 'Dewi, ich habe am Samstag Geburtstag. Hier ist meine Einladung.', id: 'Dewi, hari Sabtu aku ulang tahun. Ini undanganku.' },
      { who: 'b', text: 'Oh, danke! Wo ist die Feier?', id: 'Oh, terima kasih! Pestanya di mana?' },
      { who: 'a', text: 'Bei mir im Garten. Wir grillen und feiern bis spät.', id: 'Di kebun rumahku. Kita bakar-bakaran dan berpesta sampai malam.' },
      { who: 'b', text: 'Toll! Soll ich etwas mitbringen?', id: 'Asyik! Aku perlu bawa sesuatu?' },
      { who: 'a', text: 'Vielleicht ein Getränk, zum Beispiel Saft.', id: 'Mungkin minuman, misalnya jus.' },
      { who: 'b', text: 'Gern. Kommen viele Gäste?', id: 'Boleh. Banyak tamu yang datang?' },
      { who: 'a', text: 'Ja, ungefähr zwanzig. Du kannst meine Bekannten kennenlernen.', id: 'Ya, sekitar dua puluh. Kamu bisa berkenalan dengan kenalan-kenalanku.' },
      { who: 'b', text: 'Super! Ich kaufe auch ein kleines Geschenk.', id: 'Mantap! Aku juga beli hadiah kecil.' },
      { who: 'a', text: 'Das ist lieb von dir! Ich freue mich.', id: 'Baik sekali kamu! Aku senang.' },
      { who: 'b', text: 'Ich auch. Bis Samstag! Dann sage ich: Herzlichen Glückwunsch!', id: 'Aku juga. Sampai hari Sabtu! Nanti aku ucapkan: selamat ulang tahun!' },
    ],
  },
  {
    title: 'Tur keliling kota',
    scene: 'Pak Weber, pemandu wisata, menyambut Bu Lestari dalam tur kota tua.',
    a: { name: 'Herr Weber', voice: 'm' },
    b: { name: 'Frau Lestari', voice: 'f' },
    lines: [
      { who: 'a', text: 'Herzlich willkommen, meine Damen und Herren!', id: 'Selamat datang, Bapak dan Ibu sekalian!' },
      { who: 'b', text: 'Guten Tag! Ist das hier die Führung durch die Altstadt?', id: 'Selamat siang! Apakah ini tur keliling kota tua?' },
      { who: 'a', text: 'Ja, genau. Sind Sie auch in der Gruppe?', id: 'Ya, betul. Anda juga ikut rombongan ini?' },
      { who: 'b', text: 'Ja. Welche Sehenswürdigkeiten besichtigen wir heute?', id: 'Ya. Tempat wisata apa saja yang kita kunjungi hari ini?' },
      { who: 'a', text: 'Zuerst den Dom, dann das Museum. Hier ist ein Prospekt für Sie.', id: 'Pertama katedral, lalu museum. Ini brosur untuk Anda.' },
      { who: 'b', text: 'Danke. Ich bin fremd hier. Was kann man noch machen?', id: 'Terima kasih. Saya orang baru di sini. Apa lagi yang bisa dilakukan?' },
      { who: 'a', text: 'Am Sonntag kann man wandern oder Rad fahren.', id: 'Hari Minggu orang bisa hiking atau bersepeda.' },
      { who: 'b', text: 'Das klingt schön. Die Stadt ist sehr international.', id: 'Kedengarannya menyenangkan. Kota ini sangat internasional.' },
      { who: 'a', text: 'Ja, hier leben Menschen aus vielen Ländern. Sind Sie zufrieden?', id: 'Ya, di sini tinggal orang dari banyak negara. Anda puas?' },
      { who: 'b', text: 'Ja, sehr! Am Sonntag gehe ich dann wandern.', id: 'Ya, sangat! Kalau begitu hari Minggu saya pergi hiking.' },
    ],
  },
]

export default leute
