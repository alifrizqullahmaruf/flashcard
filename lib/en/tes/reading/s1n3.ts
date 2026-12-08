import type { Section } from './types'

export const SECTION: Section = {
  n: 3,
  context: 'Satu teks panjang tentang sejarah sebuah kanal di Inggris utara: masa jayanya, kemundurannya, dan bagaimana relawan menghidupkannya kembali, dengan pendapat beberapa orang.',
  blocks: [
    {
      passage: {
        title: 'The second life of the Calder Valley Canal',
        paragraphs: [
          {
            label: 'A',
            text: 'When the Calder Valley Canal opened in 1798, it was one of the busiest transport routes in the north of England. Horses walked along the towpath pulling narrow boats loaded with coal, wool and stone, and a journey that had taken three days by road could be completed in less than one. Towns along its banks grew rapidly, and for almost fifty years the canal company paid its owners some of the highest profits in the country. The canal had been dug almost entirely by hand by around two thousand labourers, and it climbed over the hills through a series of forty-one locks.',
          },
          {
            label: 'B',
            text: 'Its success did not last. In the 1840s a railway line was built through the same valley, and it could move goods far more quickly and in all weathers. The canal company cut its prices again and again in an attempt to compete, but by the end of the century most of its traffic had gone. Some boatmen found work on the railway, but many families who had lived and worked on the boats for generations were forced to move into the towns. The last working boat carried a load of coal in 1937. After that, the canal was largely forgotten. Parts of it were filled in to make way for roads, while other sections became overgrown and were used by local people as a place to dump unwanted rubbish.',
          },
          {
            label: 'C',
            text: 'The idea of bringing the canal back to life began with a small group of walkers in the early 1970s. Margaret Hollis, a retired teacher who was one of the founders of the Calder Valley Canal Society, remembers the reaction they received. ‘People thought we were mad,’ she says. ‘The council saw the canal as a danger and wanted to fill in what was left of it. We had no money and no experience, only a belief that it was worth saving.’ The society’s first project was modest: volunteers spent their weekends pulling shopping trolleys and old bicycles out of a two-mile stretch of water near the town of Hebbleton. The job took almost a year, and Hollis believes it was this first success that persuaded the local newspaper, and eventually the council, to take the society seriously.',
          },
          {
            label: 'D',
            text: 'Over the next thirty years, the volunteers repaired locks, rebuilt bridges and cleared more than twenty miles of the route. The most difficult task was in the town of Sowden, where a section of the canal had been replaced by a road in the 1960s. According to David Okafor, the engineer who led the work, the solution was a short tunnel underneath the road. ‘Moving the road was simply too expensive,’ he explains, ‘but a tunnel meant the traffic above could continue as normal while we worked.’ The tunnel took two years to build, and the canal was finally reopened along its whole length in 2002. Okafor admits there were moments when he doubted it could be done. ‘We found old mine workings under the road that nobody had mapped,’ he says, ‘and for six months the project stood still.’',
          },
          {
            label: 'E',
            text: 'Today the canal has a very different purpose. Instead of coal and wool, its boats carry holidaymakers, and its towpath is used by thousands of walkers and cyclists every week. Tom Garside, who hires out holiday boats from a base at Hebbleton, believes that the canal has transformed the local economy. ‘When I started, I had two boats,’ he says. ‘Now I have fourteen, and the cafés and pubs along the canal depend on the visitors we bring.’ However, he admits that the season is short. ‘From November to March, the boats sit in the yard and I have to find other ways of paying my staff.’ He has tried offering cheaper winter breaks, but says that few people want to spend a holiday on a cold boat.',
          },
          {
            label: 'F',
            text: 'The water itself has also changed. Dr Amira Shah, an ecologist who has studied the canal for over a decade, says that it now supports a wider range of wildlife than many natural rivers in the area. Otters, which had disappeared from the valley, have been seen again, and several rare water plants are growing in the quieter stretches. Yet she is concerned about the growing number of boats. ‘Engines stir up the mud at the bottom and make the water cloudy, which affects the plants,’ she explains. She would like the busiest sections to have a lower speed limit. Not everyone agrees. Boat owners argue that modern engines are quieter and cleaner than in the past, and that a lower limit would make journeys too slow for holidaymakers with only a week to spare.',
          },
          {
            label: 'G',
            text: 'Keeping the canal open is expensive. Locks need regular repair, and the banks must be checked after heavy rain. Most of the money comes from boat licences and a grant from the national government, but Ruth Pennington, the society’s current chair, warns that this grant is not guaranteed. ‘We cannot rely on volunteers for ever,’ she says. ‘Many of the people who did the original work are now in their seventies.’ The society is now running training days to attract younger members, and has started offering school visits so that children can learn about the canal’s history. Pennington is hopeful, however. ‘Last year, a third of the people at our training days were under thirty,’ she says. ‘That is the best sign we have had for a long time.’',
          },
        ],
      },
      groups: [
        {
          kind: 'mcq',
          instruction: 'Choose the correct letter, A, B, C or D.',
          items: [
            {
              n: 28,
              text: 'What does the writer say about the canal in its early years?',
              options: [
                'It made a great deal of money for the people who owned it.',
                'It was mainly used for carrying passengers.',
                'It took several days to travel along its whole length.',
                'It was built to replace an older railway line.',
              ],
              answer: 'A',
              explain: 'Paragraf A: selama hampir lima puluh tahun perusahaan kanal memberi keuntungan termasuk yang tertinggi di negeri itu. B salah (mengangkut batu bara, wol, batu); C salah (perjalanan kurang dari sehari); D salah (rel kereta datang belakangan).',
              quote: 'the canal company paid its owners some of the highest profits in the country',
            },
            {
              n: 29,
              text: 'Why did the canal lose most of its traffic?',
              options: [
                'The canal company raised its prices.',
                'A faster form of transport became available.',
                'The water froze during the winter months.',
                'The coal mines in the valley closed down.',
              ],
              answer: 'B',
              explain: 'Rel kereta api bisa memindahkan barang jauh lebih cepat. A salah: perusahaan justru menurunkan harga. C dan D tidak disebut sebagai alasan.',
              quote: 'it could move goods far more quickly and in all weathers',
            },
            {
              n: 30,
              text: 'According to Margaret Hollis, the council in the 1970s',
              options: [
                'offered the society a small amount of money.',
                'asked volunteers to clear rubbish from the water.',
                'wanted to get rid of the remaining canal.',
                'encouraged walkers to use the towpath.',
              ],
              answer: 'C',
              explain: 'Menurut Margaret Hollis, dewan kota menganggap kanal berbahaya dan ingin menimbun sisanya. Membersihkan sampah adalah ide relawan sendiri, bukan permintaan dewan.',
              quote: 'The council saw the canal as a danger and wanted to fill in what was left of it',
            },
            {
              n: 31,
              text: 'Why was a tunnel built in Sowden?',
              options: [
                'The road above it was due to be widened.',
                'It was cheaper than changing the route of the road.',
                'The original canal had always gone underground there.',
                'Local people did not want to lose their bridge.',
              ],
              answer: 'B',
              explain: 'David Okafor bilang memindahkan jalan terlalu mahal, jadi terowongan dipilih. Pilihan lain tidak disebut.',
              quote: 'Moving the road was simply too expensive',
            },
          ],
        },
        {
          kind: 'match',
          instruction: 'Look at the following statements and the list of people below. Match each statement with the correct person, A–E.',
          prompt: 'List of people',
          options: ['Margaret Hollis', 'David Okafor', 'Tom Garside', 'Amira Shah', 'Ruth Pennington'],
          items: [
            {
              n: 32,
              text: 'Some businesses rely on the people who come to use the canal.',
              answer: 'C',
              explain: 'Tom Garside bilang kafe dan pub di sepanjang kanal bergantung pada pengunjung yang ia datangkan.',
              quote: 'the cafés and pubs along the canal depend on the visitors we bring',
            },
            {
              n: 33,
              text: 'Boats should be made to travel more slowly in certain places.',
              answer: 'D',
              explain: 'Dr Amira Shah ingin bagian kanal yang paling ramai punya batas kecepatan lebih rendah.',
              quote: 'She would like the busiest sections to have a lower speed limit',
            },
            {
              n: 34,
              text: 'The original group lacked both funds and knowledge.',
              answer: 'A',
              explain: 'Margaret Hollis: “Kami tidak punya uang dan tidak punya pengalaman.”',
              quote: 'We had no money and no experience, only a belief that it was worth saving',
            },
            {
              n: 35,
              text: 'The people who restored the canal are getting older.',
              answer: 'E',
              explain: 'Ruth Pennington mengingatkan bahwa banyak relawan awal sekarang berusia tujuh puluhan.',
              quote: 'Many of the people who did the original work are now in their seventies',
            },
            {
              n: 36,
              text: 'A solution was chosen that did not interrupt the daily life of the town.',
              answer: 'B',
              explain: 'David Okafor menjelaskan terowongan membuat lalu lintas di atasnya tetap berjalan normal selama pekerjaan.',
              quote: 'a tunnel meant the traffic above could continue as normal while we worked',
            },
          ],
        },
        {
          kind: 'gap',
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from the text for each answer.',
          limit: { words: 1, number: false },
          title: 'The canal today',
          lines: [
            'The canal now attracts many visitors, but boat hire is difficult in winter because the {{37}} is short. The canal is home to more wildlife than before: {{38}} have returned to the valley. However, boat engines disturb the mud and make the water cloudy. Most of the money for repairs comes from licences and a government {{39}}, and the society hopes to attract younger members by running training days and offering {{40}} visits.',
          ],
          items: [
            {
              n: 37,
              answer: ['season'],
              explain: 'Tom Garside mengakui musim (season) sewa kapal pendek; dari November sampai Maret kapal tidak dipakai.',
              quote: 'However, he admits that the season is short',
            },
            {
              n: 38,
              answer: ['otters'],
              explain: 'Berang-berang (otters) yang dulu hilang dari lembah kini terlihat lagi.',
              quote: 'Otters, which had disappeared from the valley, have been seen again',
            },
            {
              n: 39,
              answer: ['grant'],
              explain: 'Sebagian besar dana berasal dari lisensi kapal dan hibah (grant) pemerintah nasional.',
              quote: 'Most of the money comes from boat licences and a grant from the national government',
            },
            {
              n: 40,
              answer: ['school'],
              explain: 'Perkumpulan mulai menawarkan kunjungan sekolah agar anak-anak belajar sejarah kanal. Frasa di teks: “school visits”; “children” tidak cocok karena tidak membentuk frasa yang ada di teks.',
              quote: 'has started offering school visits so that children can learn about the canal’s history',
            },
          ],
        },
      ],
    },
  ],
}
