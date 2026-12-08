import type { Dialog } from '@/lib/learn/dialog'

const reisen: Dialog[] = [
  {
    title: 'Rencana liburan',
    scene: 'Anna dan Budi mengobrol tentang rencana liburan mereka.',
    a: { name: 'Anna', voice: 'f' },
    b: { name: 'Budi', voice: 'm' },
    lines: [
      { who: 'a', text: 'Budi, wohin reist du in den Ferien?', id: 'Budi, kamu pergi ke mana saat liburan?' },
      { who: 'b', text: 'Ich fliege nach Indonesien. Ich besuche meine Familie.', id: 'Aku terbang ke Indonesia. Aku mengunjungi keluargaku.' },
      { who: 'a', text: 'Toll! Hast du den Flug schon gebucht?', id: 'Asyik! Kamu sudah pesan tiket pesawatnya?' },
      { who: 'b', text: 'Ja. Und ich brauche kein Visum, ich habe einen indonesischen Pass.', id: 'Sudah. Dan aku tidak perlu visa, aku punya paspor Indonesia.' },
      { who: 'a', text: 'Wie lange bleibst du dort?', id: 'Berapa lama kamu tinggal di sana?' },
      { who: 'b', text: 'Drei Wochen. Ich möchte ans Meer und an den Strand.', id: 'Tiga minggu. Aku mau ke laut dan ke pantai.' },
      { who: 'a', text: 'Schön! Ich mache Urlaub in den Bergen im Süden.', id: 'Enak! Aku liburan di pegunungan di selatan.' },
      { who: 'b', text: 'Machst du viele Fotos für mich?', id: 'Kamu mau ambil banyak foto untukku?' },
      { who: 'a', text: 'Natürlich! Hast du deinen Koffer schon gepackt?', id: 'Tentu! Kamu sudah mengemas kopermu?' },
      { who: 'b', text: 'Nein, ich packe morgen. Gute Reise!', id: 'Belum, aku berkemas besok. Selamat jalan!' },
    ],
  },
  {
    title: 'Check-in di hotel',
    scene: 'Dewi tiba di hotel dan berbicara dengan Pak Weber di resepsionis.',
    a: { name: 'Dewi', voice: 'f' },
    b: { name: 'Herr Weber', voice: 'm' },
    lines: [
      { who: 'a', text: 'Guten Abend! Ich habe eine Reservierung. Mein Name ist Dewi Lestari.', id: 'Selamat malam! Saya punya reservasi. Nama saya Dewi Lestari.' },
      { who: 'b', text: 'Guten Abend, Frau Lestari. Willkommen in unserem Hotel!', id: 'Selamat malam, Ibu Lestari. Selamat datang di hotel kami!' },
      { who: 'a', text: 'Danke. Ich habe ein Einzelzimmer gebucht, richtig?', id: 'Terima kasih. Saya memesan kamar single, benar?' },
      { who: 'b', text: 'Ja, für drei Nächte. Darf ich bitte Ihren Pass sehen?', id: 'Ya, untuk tiga malam. Boleh saya lihat paspor Anda?' },
      { who: 'a', text: 'Hier, bitte. Kann ich mein Gepäck hier lassen?', id: 'Ini, silakan. Bisakah saya meninggalkan bagasi saya di sini?' },
      { who: 'b', text: 'Natürlich. Ihr Koffer kommt gleich in Ihr Zimmer.', id: 'Tentu. Koper Anda segera diantar ke kamar Anda.' },
      { who: 'a', text: 'Danke. Haben Sie einen Stadtplan? Ich möchte das Museum besuchen.', id: 'Terima kasih. Apakah Anda punya peta kota? Saya ingin mengunjungi museum.' },
      { who: 'b', text: 'Ja, hier. Der See im Norden ist auch sehr schön.', id: 'Ya, ini. Danau di sebelah utara juga sangat indah.' },
      { who: 'a', text: 'Super. Kann ich hier auch ein Taxi zum Flughafen reservieren?', id: 'Bagus. Bisakah saya juga memesan taksi ke bandara di sini?' },
      { who: 'b', text: 'Ja, gern. Wann fliegt Ihr Flugzeug?', id: 'Ya, tentu. Pesawat Anda berangkat jam berapa?' },
    ],
  },
]

export default reisen
