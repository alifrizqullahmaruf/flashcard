import type { Section } from './types'

export const SECTION: Section = {
  n: 1,
  context: 'Dua teks sehari-hari: panduan untuk pasien baru di sebuah klinik dokter umum, dan lembar informasi untuk tamu sebuah pondok liburan.',
  blocks: [
    {
      passage: {
        title: 'Riverside Medical Practice',
        subtitle: 'A guide for new patients',
        paragraphs: [
          {
            text: 'Welcome to Riverside Medical Practice. We look after around 9,000 patients living in the town and the surrounding villages. To register, please complete the registration form, which you can collect from reception or download from our website, and bring it to the surgery together with proof of your address, such as a recent bank statement. You do not need to show a passport or any other form of photo identification.',
          },
          {
            text: 'Once you are registered, you will be invited to a short health check with one of our practice nurses. This appointment is optional, but we strongly recommend it, as it allows us to learn about your medical history before you need to see a doctor. The nurse will also check your blood pressure and ask about any medicines you take regularly.',
          },
          {
            text: 'Appointments with a doctor can be booked by phone from 8 am each weekday morning, or online at any time through the patient app. Most appointments last ten minutes, so if you have more than one problem to discuss, please ask for a double appointment when you book. Telephone appointments are also available for patients who find it difficult to come in during working hours. Please arrive a few minutes early, as your appointment may be given to another patient if you are more than ten minutes late.',
          },
          {
            text: 'If you need medical help when the surgery is closed, call the national 111 service rather than going straight to the hospital. For urgent problems that cannot wait, a small number of same-day appointments are kept free each morning. Repeat prescriptions can be ordered through the app and are normally ready to collect from the pharmacy next door after two working days.',
          },
          {
            text: 'Please let reception know if you change your address or phone number. Patients who miss three appointments in a twelve-month period without telling us may be asked to register with another practice.',
          },
        ],
      },
      groups: [
        {
          kind: 'tfng',
          instruction:
            'Do the following statements agree with the information given in the text? Choose TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, or NOT GIVEN if there is no information on this.',
          items: [
            {
              n: 1,
              text: 'New patients have to show photo identification when they register.',
              answer: 'FALSE',
              quote: 'You do not need to show a passport or any other form of photo identification.',
              explain: 'Teks justru bilang pasien baru tidak perlu menunjukkan paspor atau kartu identitas berfoto; yang dibutuhkan hanya bukti alamat. Jadi FALSE.',
            },
            {
              n: 2,
              text: 'All new patients are required to attend a health check with a nurse.',
              answer: 'FALSE',
              quote: 'This appointment is optional, but we strongly recommend it',
              explain: 'Pemeriksaan dengan perawat itu "optional" (tidak wajib), hanya sangat dianjurkan. Pernyataan bilang wajib, jadi FALSE.',
            },
            {
              n: 3,
              text: 'The practice nurses have special training in caring for older people.',
              answer: 'NOT GIVEN',
              explain: 'Teks menyebut perawat memeriksa tekanan darah dan bertanya soal obat, tapi tidak ada informasi tentang pelatihan khusus perawat. Jadi NOT GIVEN.',
            },
            {
              n: 4,
              text: 'Patients can arrange to see a doctor outside normal office hours by using the app.',
              answer: 'TRUE',
              quote: 'or online at any time through the patient app',
              explain: 'Lewat aplikasi, janji bisa dibuat "at any time", jadi juga di luar jam kantor. TRUE.',
            },
            {
              n: 5,
              text: 'Patients with several health issues should request a longer appointment.',
              answer: 'TRUE',
              quote: 'if you have more than one problem to discuss, please ask for a double appointment when you book',
              explain: '"More than one problem" = beberapa masalah kesehatan; "double appointment" = janji yang lebih panjang. TRUE.',
            },
            {
              n: 6,
              text: 'The pharmacy next to the surgery is open seven days a week.',
              answer: 'NOT GIVEN',
              explain: 'Apotek di sebelah klinik memang disebut (tempat mengambil resep ulang), tapi jam bukanya sama sekali tidak dibahas. NOT GIVEN.',
            },
            {
              n: 7,
              text: 'Patients who repeatedly fail to attend appointments could lose their place at the practice.',
              answer: 'TRUE',
              quote: 'may be asked to register with another practice',
              explain: 'Pasien yang tiga kali tidak datang tanpa memberi tahu bisa diminta mendaftar di klinik lain, artinya kehilangan tempatnya di klinik ini. TRUE.',
            },
          ],
        },
      ],
    },
    {
      passage: {
        title: 'Welcome to Heather Cottage',
        subtitle: 'Information for guests',
        paragraphs: [
          {
            heading: 'Arrival and departure',
            text: 'Check-in is from 4 pm on the day of arrival, and we ask guests to leave the cottage by 10 am on the day of departure. The key is kept in a small locked box beside the front door. The code will be sent to you by text message on the morning you arrive. There is parking for two cars in the yard behind the cottage.',
          },
          {
            heading: 'Heating and hot water',
            text: 'The cottage is heated by a wood-burning stove in the living room and electric radiators upstairs. A basket of logs is provided free of charge, and extra logs can be bought from the farm shop at the end of the lane. Hot water is available at all times.',
          },
          {
            heading: 'Rubbish and recycling',
            text: 'Please put glass, cans and plastic bottles in the blue box under the sink. Please do not put food waste in the blue box. General rubbish goes in the black bin outside the kitchen door, which is emptied every Tuesday morning.',
          },
          {
            heading: 'Pets',
            text: 'Well-behaved dogs are welcome, but there is a limit of two per booking. Dogs must not be left alone in the cottage, and they are not allowed on the beds or sofas. A dog bowl and an old towel can be found in the utility room.',
          },
          {
            heading: 'Things to do',
            text: 'The nearest village, Ashby, is a twenty-minute walk across the fields and has a post office, a café and a pub that serves meals until 9 pm. If you enjoy walking, you will find a map of local footpaths in the drawer of the hall table. In wet weather, the toy museum in Ashby is a popular choice for families with young children. Bicycles can also be hired in the village from April to October.',
          },
          {
            heading: 'Problems and emergencies',
            text: 'If anything in the cottage stops working, please call the owner, Margaret Hill, on the number written beside the phone. In an emergency, the nearest hospital is in Kendal, about thirty minutes away by car.',
          },
        ],
      },
      groups: [
        {
          kind: 'gap',
          instruction: 'Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.',
          limit: { words: 2, number: true },
          lines: [
            'Guests receive the code for the key box by {{8}} on their arrival day.',
            'More firewood can be purchased at the {{9}} nearby.',
            'The black bin is collected every {{10}}.',
            'Each booking may include a maximum of {{11}} dogs.',
          ],
          items: [
            {
              n: 8,
              answer: ['text message'],
              quote: 'The code will be sent to you by text message on the morning you arrive.',
              explain: 'Kode kotak kunci dikirim lewat "text message" (SMS) pada pagi hari kedatangan.',
            },
            {
              n: 9,
              answer: ['farm shop'],
              quote: 'extra logs can be bought from the farm shop at the end of the lane',
              explain: '"Firewood" = "logs"; kayu tambahan bisa dibeli di "farm shop" di ujung jalan.',
            },
            {
              n: 10,
              answer: ['Tuesday', 'Tuesday morning'],
              quote: 'which is emptied every Tuesday morning',
              explain: 'Tempat sampah hitam dikosongkan setiap Selasa pagi. "Tuesday" atau "Tuesday morning" sama-sama benar.',
            },
            {
              n: 11,
              answer: ['two', '2'],
              quote: 'there is a limit of two per booking',
              explain: 'Batasnya dua anjing per pemesanan. "A limit of" = "a maximum of".',
            },
          ],
        },
        {
          kind: 'gap',
          instruction: 'Answer the questions below. Choose NO MORE THAN THREE WORDS from the text for each answer.',
          limit: { words: 3, number: false },
          lines: [
            'Where is the map of walking routes kept? {{12}}',
            'Which place in the village is suggested for families when it rains? {{13}}',
            'Who should guests phone if something in the cottage breaks? {{14}}',
          ],
          items: [
            {
              n: 12,
              answer: ['hall table', 'the hall table', 'drawer', 'the drawer', 'in the drawer'],
              quote: 'you will find a map of local footpaths in the drawer of the hall table',
              explain: '"Walking routes" = "local footpaths". Petanya ada di laci meja lorong (hall table).',
            },
            {
              n: 13,
              answer: ['toy museum', 'the toy museum'],
              quote: 'In wet weather, the toy museum in Ashby is a popular choice for families with young children.',
              explain: '"When it rains" = "in wet weather"; tempat yang disarankan adalah museum mainan (toy museum). Kafe dan pub disebut, tapi tidak dikaitkan dengan cuaca hujan.',
            },
            {
              n: 14,
              answer: ['Margaret Hill', 'the owner', 'Margaret', 'owner'],
              quote: 'If anything in the cottage stops working, please call the owner, Margaret Hill',
              explain: '"Something breaks" = "anything stops working". Tamu harus menelepon pemilik pondok, Margaret Hill.',
            },
          ],
        },
      ],
    },
  ],
}
