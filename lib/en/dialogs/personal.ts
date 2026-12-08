import type { Dialog } from '@/lib/learn/dialog'

const personal: Dialog[] = [
  {
    title: 'Mengisi formulir pendaftaran',
    scene: 'Andi mendaftar di klinik dokter di Bristol, dan resepsionis mengisi formulirnya lewat telepon.',
    a: { name: 'Helen', voice: 'f' },
    b: { name: 'Andi', voice: 'm' },
    lines: [
      { who: 'a', text: 'I just need to fill in a few details. Could I have your full name, please?', id: 'Saya perlu mengisi beberapa data. Boleh saya minta nama lengkap Anda?' },
      { who: 'b', text: 'Yes, it’s Andi Pratama. My first name is Andi, and my surname is Pratama.', id: 'Ya, Andi Pratama. Nama depan saya Andi, dan nama keluarga saya Pratama.' },
      { who: 'a', text: 'Could you spell your surname for me?', id: 'Bisa Anda eja nama keluarga Anda?' },
      { who: 'b', text: 'P, R, A, T, A, M, A. I don’t have a middle name.', id: 'P, R, A, T, A, M, A. Saya tidak punya nama tengah.' },
      { who: 'a', text: 'Thank you. And your date of birth?', id: 'Terima kasih. Lalu tanggal lahir Anda?' },
      { who: 'b', text: 'The fourteenth of March, nineteen ninety-six. I was born in Bandung.', id: 'Empat belas Maret, sembilan belas sembilan puluh enam. Saya lahir di Bandung.' },
      { who: 'a', text: 'So your nationality is Indonesian. What’s your occupation?', id: 'Jadi kewarganegaraan Anda Indonesia. Apa pekerjaan Anda?' },
      { who: 'b', text: 'I’m an engineer, but at the moment I’m a student here.', id: 'Saya insinyur, tapi saat ini saya mahasiswa di sini.' },
      { who: 'a', text: 'And your marital status? Single or married?', id: 'Lalu status pernikahan Anda? Lajang atau menikah?' },
      { who: 'b', text: 'Married. My wife is coming to the UK next month.', id: 'Menikah. Istri saya datang ke Inggris bulan depan.' },
      { who: 'a', text: 'Lastly, who is your emergency contact?', id: 'Terakhir, siapa kontak darurat Anda?' },
      { who: 'b', text: 'My cousin Rudi. He lives in London. I’ll give you his contact details.', id: 'Sepupu saya, Rudi. Dia tinggal di London. Saya akan berikan nomor kontaknya.' },
    ],
  },
  {
    title: 'Foto keluarga',
    scene: 'Luke melihat foto keluarga di ponsel teman sekelasnya, Maya.',
    a: { name: 'Luke', voice: 'm' },
    b: { name: 'Maya', voice: 'f' },
    lines: [
      { who: 'a', text: 'Is this your family? There are so many people!', id: 'Ini keluargamu? Banyak sekali orangnya!' },
      { who: 'b', text: 'Yes, it was my grandparents’ anniversary. Almost every relative came.', id: 'Ya, waktu itu ulang tahun pernikahan kakek nenekku. Hampir semua kerabat datang.' },
      { who: 'a', text: 'Who’s the tall man with the beard?', id: 'Siapa pria tinggi yang berjanggut itu?' },
      { who: 'b', text: 'That’s my uncle. He’s really outgoing and talkative, the opposite of my dad.', id: 'Itu pamanku. Dia sangat supel dan banyak bicara, kebalikan dari ayahku.' },
      { who: 'a', text: 'And the girl with curly hair next to you?', id: 'Lalu gadis berambut keriting di sebelahmu?' },
      { who: 'b', text: 'My niece. She’s a teenager now and a bit moody, but she’s very generous.', id: 'Keponakanku. Sekarang dia remaja dan agak moody, tapi dia sangat murah hati.' },
      { who: 'a', text: 'You look like your mum, you know. Same smile.', id: 'Kamu mirip ibumu, lho. Senyumnya sama.' },
      { who: 'b', text: 'Everyone says that, but I take after my dad. We’re both quite shy.', id: 'Semua orang bilang begitu, tapi sifatku mirip ayahku. Kami berdua cukup pemalu.' },
      { who: 'a', text: 'I’m an only child, so big families always seem so cheerful to me.', id: 'Aku anak tunggal, jadi keluarga besar selalu terlihat ceria bagiku.' },
      { who: 'b', text: 'They are, but it’s also loud! My grandmother brought up seven children.', id: 'Memang, tapi juga ramai! Nenekku membesarkan tujuh anak.' },
      { who: 'a', text: 'Seven? She must be very hard-working.', id: 'Tujuh? Dia pasti sangat pekerja keras.' },
    ],
  },
]

export default personal
