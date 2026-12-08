import type { Dialog } from '@/lib/learn/dialog'

const koerper: Dialog[] = [
  {
    title: 'Teman yang sedang flu',
    scene: 'Anna bertemu Budi di kampus. Budi terlihat tidak sehat.',
    a: { name: 'Anna', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Hallo Budi! Du siehst müde aus. Bist du krank?', id: 'Halo Budi! Kamu kelihatan capek. Kamu sakit?' },
      { who: 'b', text: 'Ja, ich habe eine Erkältung. Mein Kopf tut weh.', id: 'Iya, aku masuk angin. Kepalaku sakit.' },
      { who: 'a', text: 'Oh nein! Hast du auch Fieber?', id: 'Aduh! Kamu juga demam?' },
      { who: 'b', text: 'Ein bisschen. Mein Hals tut weh und meine Nase ist zu.', id: 'Sedikit. Tenggorokanku sakit dan hidungku tersumbat.' },
      { who: 'a', text: 'Dann geh doch zum Arzt! Die Praxis ist hier um die Ecke.', id: 'Kalau begitu pergi ke dokter saja! Tempat praktiknya di dekat sini.' },
      { who: 'b', text: 'Gute Idee. Danach gehe ich zur Apotheke.', id: 'Ide bagus. Setelah itu aku ke apotek.' },
      { who: 'a', text: 'Soll ich dir helfen? Ich kann Tabletten für dich holen.', id: 'Mau aku bantu? Aku bisa belikan tablet obat untukmu.' },
      { who: 'b', text: 'Danke, das ist sehr nett. Ich möchte nur schlafen.', id: 'Makasih, baik sekali. Aku cuma ingin tidur.' },
      { who: 'a', text: 'Ja, schlaf viel und trink Tee. Gute Besserung!', id: 'Iya, tidur yang banyak dan minum teh. Semoga cepat sembuh!' },
      { who: 'b', text: 'Danke, Anna! Bis bald.', id: 'Makasih, Anna! Sampai nanti.' },
    ],
  },
  {
    title: 'Periksa ke dokter',
    scene: 'Rizky sakit perut dan memeriksakan diri ke Dokter Wagner.',
    a: { name: 'Frau Doktor Wagner', voice: 'f' },
    b: { name: 'Rizky', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Tag. Was fehlt Ihnen?', id: 'Selamat siang. Apa keluhan Anda?' },
      { who: 'b', text: 'Guten Tag. Ich habe starke Schmerzen im Bauch.', id: 'Selamat siang. Perut saya sakit sekali.' },
      { who: 'a', text: 'Seit wann haben Sie die Schmerzen?', id: 'Sejak kapan Anda merasa sakit?' },
      { who: 'b', text: 'Seit gestern. Ich kann auch nicht gut schlafen.', id: 'Sejak kemarin. Saya juga tidak bisa tidur nyenyak.' },
      { who: 'a', text: 'Zeigen Sie mir bitte, wo genau es wehtut.', id: 'Tolong tunjukkan kepada saya, tepatnya di mana yang sakit.' },
      { who: 'b', text: 'Hier, rechts unten. Und manchmal tut mir auch der Rücken weh.', id: 'Di sini, kanan bawah. Kadang-kadang punggung saya juga sakit.' },
      { who: 'a', text: 'Ihr Herz ist in Ordnung, und Sie haben kein Fieber.', id: 'Jantung Anda normal, dan Anda tidak demam.' },
      { who: 'b', text: 'Muss ich ins Krankenhaus?', id: 'Apakah saya harus ke rumah sakit?' },
      { who: 'a', text: 'Nein. Ich gebe Ihnen ein Medikament. Nehmen Sie morgens eine Tablette.', id: 'Tidak. Saya beri Anda obat. Minum satu tablet setiap pagi.' },
      { who: 'b', text: 'Vielen Dank, Frau Doktor. Hoffentlich bin ich bald wieder gesund.', id: 'Terima kasih banyak, Bu Dokter. Semoga saya segera sehat kembali.' },
    ],
  },
]

export default koerper
