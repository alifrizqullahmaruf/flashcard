import type { Dialog } from '@/lib/learn/dialog'

const familie: Dialog[] = [
  {
    title: 'Foto keluarga',
    scene: 'Anna menunjukkan foto keluarganya kepada Rizky di kampus.',
    a: { name: 'Rizky', voice: 'm' },
    b: { name: 'Anna', voice: 'f' },
    lines: [
      { who: 'a', text: 'Anna, ist das deine Familie auf dem Foto?', id: 'Anna, itu keluargamu di foto?' },
      { who: 'b', text: 'Ja! Das sind meine Eltern, meine Mutter und mein Vater.', id: 'Iya! Ini orang tuaku, ibuku dan ayahku.' },
      { who: 'a', text: 'Und wer ist das Mädchen hier?', id: 'Lalu siapa anak perempuan ini?' },
      { who: 'b', text: 'Das ist meine Schwester Lena. Der Junge ist mein Bruder.', id: 'Ini saudara perempuanku, Lena. Anak laki-laki itu saudara laki-lakiku.' },
      { who: 'a', text: 'Du hast zwei Geschwister? Ich habe nur einen Bruder.', id: 'Kamu punya dua saudara kandung? Aku cuma punya satu saudara laki-laki.' },
      { who: 'b', text: 'Und hier sind meine Großeltern, Oma und Opa.', id: 'Dan ini kakek-nenekku, Oma dan Opa.' },
      { who: 'a', text: 'Sie sehen sehr nett aus. Und wer ist das Baby?', id: 'Mereka kelihatan ramah sekali. Lalu bayi itu siapa?' },
      { who: 'b', text: 'Das Baby ist der Sohn von meiner Tante.', id: 'Bayi itu anak laki-laki tanteku.' },
      { who: 'a', text: 'Süß! Ist dein Bruder verheiratet?', id: 'Lucu! Saudaramu sudah menikah?' },
      { who: 'b', text: 'Nein, er ist ledig. Aber er hat eine Freundin.', id: 'Belum, dia masih lajang. Tapi dia punya pacar.' },
    ],
  },
  {
    title: 'Ngobrol dengan tetangga',
    scene: 'Bu Weber bertemu tetangganya, Pak Pratama, di depan rumah.',
    a: { name: 'Frau Weber', voice: 'f' },
    b: { name: 'Herr Pratama', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Tag, Herr Pratama! Wie geht es Ihrer Frau?', id: 'Selamat siang, Pak Pratama! Apa kabar istri Anda?' },
      { who: 'b', text: 'Danke, gut. Meine Frau und meine Tochter sind heute bei Freunden.', id: 'Baik, terima kasih. Istri dan putri saya hari ini sedang di rumah teman.' },
      { who: 'a', text: 'Wie alt ist Ihre Tochter jetzt?', id: 'Berapa umur putri Anda sekarang?' },
      { who: 'b', text: 'Sie ist sieben, und unser Sohn ist zwölf. Haben Sie auch Kinder?', id: 'Dia tujuh tahun, dan putra kami dua belas. Anda juga punya anak?' },
      { who: 'a', text: 'Ja, zwei Kinder. Aber sie wohnen nicht mehr hier.', id: 'Ya, dua anak. Tapi mereka sudah tidak tinggal di sini.' },
      { who: 'b', text: 'Wo wohnt Ihre Familie denn?', id: 'Memangnya keluarga Anda tinggal di mana?' },
      { who: 'a', text: 'Mein Sohn wohnt in Hamburg. Meine Tochter ist geschieden und wohnt in Köln.', id: 'Putra saya tinggal di Hamburg. Putri saya sudah bercerai dan tinggal di Köln.' },
      { who: 'b', text: 'Mein Onkel wohnt auch in Hamburg. Die Leute dort sind sehr nett.', id: 'Paman saya juga tinggal di Hamburg. Orang-orang di sana ramah sekali.' },
      { who: 'a', text: 'Ja, das stimmt. Mein Mann kommt aus Hamburg.', id: 'Ya, betul. Suami saya berasal dari Hamburg.' },
      { who: 'b', text: 'Die Welt ist klein! Bis bald, Frau Weber.', id: 'Dunia ini sempit! Sampai nanti, Bu Weber.' },
    ],
  },
]

export default familie
