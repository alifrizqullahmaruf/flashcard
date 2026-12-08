import type { Section } from './types'

export const SECTION: Section = {
  n: 1,
  context: 'Dua teks sehari-hari: lima kelas malam di sebuah pusat komunitas, lalu selebaran tentang layanan sampah dan daur ulang yang baru di sebuah kota.',
  blocks: [
    {
      passage: {
        title: 'Evening classes at Millbrook Community Centre',
        subtitle: 'Spring term starts on Monday 14 April',
        paragraphs: [
          {
            label: 'A',
            heading: 'Conversational Spanish',
            text: 'Planning a holiday or just want to chat with Spanish-speaking neighbours? This relaxed class is for complete beginners and concentrates on speaking rather than grammar. Classes run on Tuesdays from 7 pm to 8.30 pm for ten weeks. The course fee of £85 includes a coursebook, which you can keep. Places are limited to twelve, so early booking is advised.',
          },
          {
            label: 'B',
            heading: 'Basic Car Maintenance',
            text: 'Learn how to check your oil, change a tyre and spot small problems before they become expensive repairs. Sessions take place in the centre’s garage on Wednesday evenings. Please wear old clothes, as you will get your hands dirty. Gloves and all tools are provided. The fee is £60 for six weeks, and a discount is available for people who are currently unemployed.',
          },
          {
            label: 'C',
            heading: 'Cooking on a Budget',
            text: 'Our popular cookery course shows you how to make healthy meals for a family of four for under £10. Each week you will prepare two dishes and take them home to share, so bring a couple of containers with lids. The course runs on Thursday evenings. Please tell the tutor about any food allergies before the first session. Fee: £70 for eight weeks, ingredients included.',
          },
          {
            label: 'D',
            heading: 'Computers for the Terrified',
            text: 'If you have never used a computer, or you feel nervous about going online, this gentle course is for you. You will learn to send emails, video-call your family and shop safely on the internet. Laptops are provided, but you are welcome to bring your own tablet. Classes are on Monday afternoons, and the course is free for anyone aged over 65.',
          },
          {
            label: 'E',
            heading: 'Watercolour Painting',
            text: 'Whether you are a beginner or have painted before, our friendly tutor will help you develop your skills. The class meets on Friday evenings, and in the final week your work will be shown in an exhibition in the centre’s café. Paints and paper can be bought from the tutor at the first session. The fee is £75 for ten weeks.',
          },
        ],
      },
      groups: [
        {
          kind: 'para',
          instruction: 'Look at the five classes, A–E. Which class mentions the following? Write the correct letter, A–E. You may use any letter more than once.',
          items: [
            {
              n: 1,
              text: 'a lower price for people without a job',
              answer: 'B',
              explain: 'Kelas B menyebut diskon untuk orang yang sedang menganggur (unemployed) = tanpa pekerjaan. Kelas D gratis, tapi untuk usia di atas 65, bukan untuk pengangguran.',
              quote: 'a discount is available for people who are currently unemployed',
            },
            {
              n: 2,
              text: 'students’ work being displayed to the public',
              answer: 'E',
              explain: 'Di kelas E, karya peserta dipamerkan (shown in an exhibition) di kafe pusat komunitas pada minggu terakhir.',
              quote: 'in the final week your work will be shown in an exhibition in the centre’s café',
            },
            {
              n: 3,
              text: 'a book that is included in the price',
              answer: 'A',
              explain: 'Biaya kelas A sudah termasuk buku pelajaran (coursebook) yang boleh dibawa pulang.',
              quote: 'The course fee of £85 includes a coursebook, which you can keep',
            },
            {
              n: 4,
              text: 'a need to bring something from home to every class',
              answer: 'C',
              explain: 'Kelas C meminta peserta membawa wadah bertutup untuk membawa pulang masakan tiap minggu. Kelas D hanya “boleh” membawa tablet, bukan keharusan.',
              quote: 'bring a couple of containers with lids',
            },
            {
              n: 5,
              text: 'a class that takes place during the day',
              answer: 'D',
              explain: 'Kelas D berlangsung pada Senin siang (Monday afternoons); kelas lain semuanya malam hari.',
              quote: 'Classes are on Monday afternoons',
            },
            {
              n: 6,
              text: 'a warning that the class may fill up quickly',
              answer: 'A',
              explain: 'Kelas A hanya untuk dua belas orang, jadi disarankan mendaftar lebih awal.',
              quote: 'Places are limited to twelve, so early booking is advised',
            },
            {
              n: 7,
              text: 'materials that students have to pay for separately',
              answer: 'E',
              explain: 'Di kelas E, cat dan kertas dibeli dari tutor, jadi tidak termasuk biaya kursus. Di kelas B dan C, alat dan bahan sudah disediakan atau termasuk.',
              quote: 'Paints and paper can be bought from the tutor at the first session',
            },
          ],
        },
      ],
    },
    {
      passage: {
        title: 'Changes to your bin collections',
        subtitle: 'Information from Westbury Town Council',
        paragraphs: [
          {
            text: 'From Monday 2 June, Westbury Town Council is changing the way it collects household waste. The aim is to increase the amount of rubbish that is recycled and to reduce the cost of sending waste to landfill. Every household in the town will be affected by the new service.',
          },
          {
            text: 'Each home will receive three bins. The green bin is for garden waste, such as grass and leaves, and will be emptied every two weeks between March and November. The blue bin is for paper, cardboard, glass bottles and tins. The black bin is for general waste that cannot be recycled, and this will now be collected every two weeks instead of every week.',
          },
          {
            text: 'Food waste will be collected separately in a small brown caddy, which will be emptied every week. Residents can use any plastic bag to line the caddy, or buy special paper liners from local supermarkets. Food waste is turned into energy at a plant just outside the town.',
          },
          {
            text: 'Your bins should be left at the edge of your property by 7 am on your collection day. Please make sure that the lids are closed, as the crew will not take bins that are overflowing. Extra bags left next to a bin will also not be collected.',
          },
          {
            text: 'Large items such as furniture and fridges are not part of the regular service. The council will collect up to three large items for a fee of £25, and this service can be booked online or by phone. Alternatively, you can take them to the recycling centre on Mill Lane free of charge.',
          },
          {
            text: 'The new bins will be delivered during May. If you have not received yours by 30 May, please contact the council. Households with five or more people can apply for a larger black bin.',
          },
        ],
      },
      groups: [
        {
          kind: 'tfng',
          instruction: 'Do the following statements agree with the information given in the text? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
          items: [
            {
              n: 8,
              text: 'One reason for the new service is to save money.',
              answer: 'TRUE',
              explain: 'Paragraf pertama menyebut tujuan mengurangi biaya pembuangan sampah ke TPA (reduce the cost), artinya menghemat uang.',
              quote: 'to reduce the cost of sending waste to landfill',
            },
            {
              n: 9,
              text: 'Garden waste will be collected throughout the year.',
              answer: 'FALSE',
              explain: 'Sampah kebun hanya diambil antara Maret dan November, bukan sepanjang tahun.',
              quote: 'will be emptied every two weeks between March and November',
            },
            {
              n: 10,
              text: 'General waste will be collected less often than before.',
              answer: 'TRUE',
              explain: 'Tong hitam kini diambil dua minggu sekali, sebelumnya tiap minggu, jadi lebih jarang.',
              quote: 'this will now be collected every two weeks instead of every week',
            },
            {
              n: 11,
              text: 'Residents must buy paper liners for their food waste caddy.',
              answer: 'FALSE',
              explain: 'Warga boleh memakai kantong plastik apa saja; kantong kertas khusus hanya pilihan, bukan keharusan.',
              quote: 'Residents can use any plastic bag to line the caddy, or buy special paper liners from local supermarkets',
            },
            {
              n: 12,
              text: 'The food waste plant provides electricity for homes in Westbury.',
              answer: 'NOT GIVEN',
              explain: 'Teks hanya bilang sisa makanan diubah menjadi energi di sebuah pabrik di luar kota. Tidak disebut energinya dipakai untuk rumah-rumah di Westbury.',
            },
            {
              n: 13,
              text: 'Bags placed beside a full bin will be taken away.',
              answer: 'FALSE',
              explain: 'Kantong tambahan di samping tong tidak akan diambil.',
              quote: 'Extra bags left next to a bin will also not be collected',
            },
            {
              n: 14,
              text: 'Residents can get rid of an old fridge without paying.',
              answer: 'TRUE',
              explain: 'Barang besar bisa dibawa sendiri ke pusat daur ulang di Mill Lane secara gratis (free of charge).',
              quote: 'you can take them to the recycling centre on Mill Lane free of charge',
            },
          ],
        },
      ],
    },
  ],
}
