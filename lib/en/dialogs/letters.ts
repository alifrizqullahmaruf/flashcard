import type { Dialog } from '@/lib/learn/dialog'

const letters: Dialog[] = [
  {
    title: 'Menyusun email keluhan',
    scene: 'Rizky minta bantuan teman serumahnya, Hannah, menulis email keluhan resmi ke perusahaan internet.',
    a: { name: 'Rizky', voice: 'm' },
    b: { name: 'Hannah', voice: 'f' },
    lines: [
      { who: 'a', text: 'Our internet has been down for a week. I want to write a formal letter to the company, but I’m not sure how to start.', id: 'Internet kita sudah mati seminggu. Aku mau menulis surat resmi ke perusahaannya, tapi aku tidak yakin cara memulainya.' },
      { who: 'b', text: 'Do you know the name of the manager?', id: 'Kamu tahu nama manajernya?' },
      { who: 'a', text: 'No, so should I write Dear Sir or Madam?', id: 'Tidak, jadi apakah aku tulis Dear Sir or Madam?' },
      { who: 'b', text: 'Yes, and then you finish with Yours faithfully. Now explain the purpose in the first paragraph.', id: 'Ya, lalu kamu tutup dengan Yours faithfully. Sekarang jelaskan tujuannya di paragraf pertama.' },
      { who: 'a', text: 'How about this. I am writing to complain about the poor service we have received since the first of May.', id: 'Bagaimana kalau begini. Saya menulis untuk mengeluhkan buruknya layanan yang kami terima sejak tanggal satu Mei.' },
      { who: 'b', text: 'Good. Then say what happened. Mention that you called three times and nobody helped.', id: 'Bagus. Lalu ceritakan apa yang terjadi. Sebutkan bahwa kamu sudah menelepon tiga kali dan tidak ada yang membantu.' },
      { who: 'a', text: 'Should I say that the service is unacceptable?', id: 'Apakah aku perlu bilang layanannya tidak bisa diterima?' },
      { who: 'b', text: 'Definitely. Then ask them to take action. For example, I would be grateful if you could refund one month of the bill.', id: 'Tentu. Lalu minta mereka bertindak. Misalnya, saya akan berterima kasih jika Anda dapat mengembalikan biaya satu bulan.' },
      { who: 'a', text: 'And add that I need it fixed as a matter of urgency, because I work from home.', id: 'Dan tambahkan bahwa aku butuh ini segera diperbaiki, karena aku bekerja dari rumah.' },
      { who: 'b', text: 'Keep a polite tone, though, and don’t use any contractions. End with I look forward to hearing from you.', id: 'Tapi tetap jaga nada sopan, dan jangan pakai bentuk singkat. Tutup dengan I look forward to hearing from you.' },
      { who: 'a', text: 'Great. I’ll also enclose a copy of my contract.', id: 'Bagus. Aku juga akan melampirkan salinan kontrakku.' },
    ],
  },
  {
    title: 'Membalas email sahabat',
    scene: 'Nadia menulis balasan email untuk sahabatnya di Inggris, dibantu teman sekelasnya, Oliver.',
    a: { name: 'Oliver', voice: 'm' },
    b: { name: 'Nadia', voice: 'f' },
    lines: [
      { who: 'b', text: 'My friend Anna sent me an email last month, and I still haven’t replied. Can you check my answer?', id: 'Sahabatku Anna mengirim email bulan lalu, dan aku belum membalasnya. Bisa kamu cek balasanku?' },
      { who: 'a', text: 'Sure. It’s an informal email, so you can start with Dear Anna or just Hi.', id: 'Boleh. Ini email tidak resmi, jadi kamu bisa mulai dengan Dear Anna atau cukup Hi.' },
      { who: 'b', text: 'I wrote Dear Anna. Then, It was lovely to hear from you. I hope you are well.', id: 'Aku tulis Dear Anna. Lalu, senang sekali mendapat kabar darimu. Semoga kamu baik-baik saja.' },
      { who: 'a', text: 'Nice. You should apologise for the delay in replying, too.', id: 'Bagus. Kamu juga sebaiknya minta maaf karena terlambat membalas.' },
      { who: 'b', text: 'Then I tell her my news. Guess what? I passed my IELTS exam!', id: 'Lalu aku ceritakan kabarku. Coba tebak? Aku lulus ujian IELTS!' },
      { who: 'a', text: 'Brilliant. Didn’t she invite you to visit her in Leeds?', id: 'Hebat. Bukankah dia mengundangmu berkunjung ke Leeds?' },
      { who: 'b', text: 'Yes. I wrote, Thank you for the invitation. I would be delighted to come in August.', id: 'Ya. Aku tulis, terima kasih atas undangannya. Aku akan senang sekali datang bulan Agustus.' },
      { who: 'a', text: 'Ask her a question too, so she has something to answer. Something like Do you fancy going to the coast together?', id: 'Tanyakan sesuatu juga, supaya dia punya sesuatu untuk dijawab. Misalnya, kamu mau pergi ke pantai bersama?' },
      { who: 'b', text: 'Good idea. And at the end, Give my love to your family. Write back soon.', id: 'Ide bagus. Dan di akhir, sampaikan salamku untuk keluargamu. Cepat balas, ya.' },
      { who: 'a', text: 'Then sign off with Love or Best wishes. Kind regards would sound too formal for a close friend.', id: 'Lalu tutup dengan Love atau Best wishes. Kind regards akan terdengar terlalu resmi untuk sahabat dekat.' },
      { who: 'b', text: 'Perfect. Many thanks, Oliver. I owe you one.', id: 'Sempurna. Terima kasih banyak, Oliver. Aku berutang budi padamu.' },
    ],
  },
]

export default letters
