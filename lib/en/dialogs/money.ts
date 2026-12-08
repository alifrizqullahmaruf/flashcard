import type { Dialog } from '@/lib/learn/dialog'

const money: Dialog[] = [
  {
    title: 'Membuka rekening bank',
    scene: 'Dewi baru pindah ke Leeds dan datang ke kantor cabang bank untuk membuka rekening.',
    a: { name: 'Mark', voice: 'm' },
    b: { name: 'Dewi', voice: 'f' },
    lines: [
      { who: 'a', text: 'Good morning. Welcome to the Park Road branch. How can I help?', id: 'Selamat pagi. Selamat datang di kantor cabang Park Road. Ada yang bisa saya bantu?' },
      { who: 'b', text: 'Hi. I’d like to open a current account. I’ve just started a job here.', id: 'Halo. Saya ingin membuka rekening giro. Saya baru mulai bekerja di sini.' },
      { who: 'a', text: 'Of course. Would you like a savings account as well? The interest rate is quite good at the moment.', id: 'Tentu. Apakah Anda mau rekening tabungan juga? Suku bunganya cukup bagus saat ini.' },
      { who: 'b', text: 'Maybe later. First I need somewhere for my salary to be paid in.', id: 'Mungkin nanti. Pertama saya butuh tempat untuk menerima gaji saya.' },
      { who: 'a', text: 'No problem. You’ll get a debit card in about a week, and your PIN will come in a separate letter.', id: 'Tidak masalah. Anda akan menerima kartu debit dalam sekitar seminggu, dan PIN Anda akan dikirim dalam surat terpisah.' },
      { who: 'b', text: 'Can I use the card for contactless payments in shops?', id: 'Apakah saya bisa memakai kartunya untuk pembayaran nirsentuh di toko?' },
      { who: 'a', text: 'Yes, and you can withdraw cash from any cash machine without a fee.', id: 'Bisa, dan Anda bisa menarik uang tunai dari ATM mana pun tanpa biaya.' },
      { who: 'b', text: 'Great. Is there a monthly charge for the account?', id: 'Bagus. Apakah ada biaya bulanan untuk rekeningnya?' },
      { who: 'a', text: 'No, it’s free. Just try not to go overdrawn, because the overdraft isn’t interest-free.', id: 'Tidak, gratis. Usahakan saja saldo tidak minus, karena cerukannya tidak bebas bunga.' },
      { who: 'b', text: 'Understood. And can I check my balance and statements online?', id: 'Saya mengerti. Dan apakah saya bisa mengecek saldo dan rekening koran secara online?' },
      { who: 'a', text: 'Yes, I’ll set up online banking for you now. You’ll also need your sort code and account number.', id: 'Bisa, saya akan mengaktifkan internet banking untuk Anda sekarang. Anda juga perlu kode sortir dan nomor rekening Anda.' },
    ],
  },
  {
    title: 'Mengatur anggaran bulanan',
    scene: 'Andi dan teman serumahnya, Sophie, membicarakan pengeluaran bulanan mereka di dapur.',
    a: { name: 'Sophie', voice: 'f' },
    b: { name: 'Andi', voice: 'm' },
    lines: [
      { who: 'a', text: 'I’ve just looked at my bank statement. I spent far too much this month.', id: 'Aku baru melihat rekening koranku. Bulan ini aku menghabiskan terlalu banyak uang.' },
      { who: 'b', text: 'Me too. The cost of living here is so high. I’m almost broke.', id: 'Aku juga. Biaya hidup di sini mahal sekali. Uangku hampir habis.' },
      { who: 'a', text: 'Maybe we should both make a budget and cut back on takeaways.', id: 'Mungkin kita berdua sebaiknya membuat anggaran dan mengurangi makanan pesan antar.' },
      { who: 'b', text: 'Good idea. My biggest expense is rent, and the gas bill is a direct debit.', id: 'Ide bagus. Pengeluaran terbesarku adalah sewa, dan tagihan gas dibayar dengan debit otomatis.' },
      { who: 'a', text: 'By the way, you still owe me twenty pounds for the electricity.', id: 'Omong-omong, kamu masih berutang dua puluh pound untuk listrik.' },
      { who: 'b', text: 'Sorry, I forgot! I’ll transfer it now. What payment reference should I use?', id: 'Maaf, aku lupa! Aku transfer sekarang. Aku harus pakai keterangan pembayaran apa?' },
      { who: 'a', text: 'Just write electricity. And I need to pay off my credit card before it’s overdue.', id: 'Tulis saja listrik. Dan aku perlu melunasi kartu kreditku sebelum jatuh tempo.' },
      { who: 'b', text: 'Do you always pay the total, or just the minimum payment?', id: 'Kamu selalu bayar penuh, atau hanya pembayaran minimum?' },
      { who: 'a', text: 'Always the total. The interest is terrible, and I don’t want any debt.', id: 'Selalu penuh. Bunganya parah, dan aku tidak mau punya utang.' },
      { who: 'b', text: 'Sensible. I’m going to save fifty pounds a month from now on.', id: 'Masuk akal. Mulai sekarang aku akan menabung lima puluh pound sebulan.' },
    ],
  },
]

export default money
