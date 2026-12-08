import type { Dialog } from '@/lib/learn/dialog'

const schule: Dialog[] = [
  {
    title: 'Di kelas bahasa Jerman',
    scene: 'Bu Weber mengajar kursus bahasa Jerman. Rizky salah satu pesertanya.',
    a: { name: 'Frau Weber', voice: 'f' },
    b: { name: 'Rizky', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Morgen! Bitte öffnen Sie Ihr Buch auf Seite zwanzig.', id: 'Selamat pagi! Silakan buka buku Anda di halaman dua puluh.' },
      { who: 'b', text: 'Entschuldigung, ich habe mein Buch vergessen.', id: 'Maaf, buku saya ketinggalan.' },
      { who: 'a', text: 'Kein Problem. Lesen Sie mit Ihrem Nachbarn.', id: 'Tidak masalah. Silakan membaca bersama teman di sebelah Anda.' },
      { who: 'b', text: 'Danke. Was bedeutet das Wort Hausaufgabe?', id: 'Terima kasih. Apa arti kata Hausaufgabe?' },
      { who: 'a', text: 'Gute Frage! Das ist eine Aufgabe für zu Hause.', id: 'Pertanyaan bagus! Itu tugas untuk dikerjakan di rumah.' },
      { who: 'b', text: 'Ah, ich verstehe. Darf ich das Wörterbuch benutzen?', id: 'Oh, saya mengerti. Boleh saya pakai kamus?' },
      { who: 'a', text: 'Ja. Bitte schreiben Sie jetzt fünf Sätze in Ihr Heft.', id: 'Boleh. Sekarang silakan tulis lima kalimat di buku tulis Anda.' },
      { who: 'b', text: 'Ist dieser Satz richtig?', id: 'Apakah kalimat ini benar?' },
      { who: 'a', text: 'Fast. Hier ist ein kleiner Fehler. Wiederholen Sie das bitte.', id: 'Hampir. Di sini ada kesalahan kecil. Tolong ulangi.' },
      { who: 'b', text: 'Danke! Gibt es am Freitag einen Test?', id: 'Terima kasih! Apakah hari Jumat ada tes?' },
    ],
  },
  {
    title: 'Belajar sebelum ujian',
    scene: 'Besok ada ujian. Budi mengajak Anna belajar bersama.',
    a: { name: 'Budi', voice: 'm' },
    b: { name: 'Anna', voice: 'f' },
    lines: [
      { who: 'a', text: 'Anna, morgen haben wir die Prüfung. Lernst du heute?', id: 'Anna, besok kita ujian. Hari ini kamu belajar?' },
      { who: 'b', text: 'Ja, ich lerne nach dem Unterricht in der Schule.', id: 'Iya, aku belajar di sekolah setelah pelajaran.' },
      { who: 'a', text: 'Können wir zusammen lernen? Ich verstehe das dritte Thema nicht.', id: 'Kita belajar bareng, yuk? Aku nggak paham topik ketiga.' },
      { who: 'b', text: 'Klar! Ich habe ein gutes Beispiel in meinem Heft.', id: 'Boleh! Aku punya contoh bagus di buku tulisku.' },
      { who: 'a', text: 'Super. Hast du auch die Lösungen zur Hausaufgabe?', id: 'Mantap. Kamu juga punya jawaban PR-nya?' },
      { who: 'b', text: 'Ja. Aber meine Antwort bei Aufgabe vier ist falsch.', id: 'Punya. Tapi jawabanku di soal nomor empat salah.' },
      { who: 'a', text: 'Dann fragen wir morgen den Lehrer.', id: 'Kalau begitu besok kita tanya ke guru.' },
      { who: 'b', text: 'Gute Idee. Hast du einen Kugelschreiber für mich? Mein Stift ist leer.', id: 'Ide bagus. Kamu punya bolpoin buatku? Penaku habis.' },
      { who: 'a', text: 'Hier, nimm meinen Bleistift. Und vergiss dein Wörterbuch nicht!', id: 'Ini, pakai pensilku. Dan jangan lupa kamusmu!' },
      { who: 'b', text: 'Danke! Bis später in der Klasse.', id: 'Makasih! Sampai nanti di kelas.' },
    ],
  },
]

export default schule
