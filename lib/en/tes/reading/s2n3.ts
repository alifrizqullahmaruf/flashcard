import type { Section } from './types'

export const SECTION: Section = {
  n: 3,
  context: 'Satu teks panjang tentang kota-kota yang mulai membatasi mobil di pusat kota: alasan, manfaat, penolakan, dan cara menjalankannya.',
  blocks: [
    {
      passage: {
        title: 'Making room for people',
        subtitle: 'Why some cities are turning their centres into car-free zones',
        paragraphs: [
          {
            label: 'A',
            text: 'In the middle of the twentieth century, planners in many European cities believed that the car represented the future. Narrow streets were widened, market squares were turned into car parks, and new ring roads were built straight through historic neighbourhoods, sometimes dividing communities that had existed for centuries. In some cities, entire tram networks were removed because they were thought to slow down the traffic. For several decades, a city’s success was often measured by how quickly traffic could move through it, and anyone who suggested limiting the number of cars was likely to be dismissed as old-fashioned. Today, however, a growing number of cities are trying to reverse this trend by reducing the space given to private vehicles, and in some central districts removing them almost entirely.',
          },
          {
            label: 'B',
            text: 'The reasons for this change are partly environmental. Road traffic is one of the main sources of air pollution in urban areas, and medical studies have linked poor air quality to asthma, heart disease and a range of other illnesses. Noise is another concern that is easy to underestimate. People who live beside busy roads often sleep badly, and over time this affects their concentration at work and at school, as well as their general well-being. Reducing the number of cars, supporters argue, is one of the quickest and cheapest ways to make cities healthier places in which to live and bring up children. Traffic also takes up a surprising amount of space: in a typical city centre, roads and car parks cover more land than parks and squares put together.',
          },
          {
            label: 'C',
            text: 'There is also an economic argument. When a medium-sized city in northern Spain closed most of its historic centre to cars at the end of the 1990s, many shopkeepers predicted that their businesses would collapse because customers would no longer be able to park outside. Instead, the number of people visiting the centre rose steadily, and shops that had stood empty for years gradually found new tenants. Researchers who later studied similar schemes in other countries found that pedestrians and cyclists tend to visit local shops more often than drivers do, even though they usually spend less on each visit. In some streets, rents have since risen above the levels seen before the scheme was introduced.',
          },
          {
            label: 'D',
            text: 'Not everyone welcomes these changes, however. Older residents and people with disabilities sometimes find it harder to reach the centre, particularly if the local bus service is slow or unreliable. Delivery companies complain that restrictions make their work slower and more expensive, and some of those extra costs are eventually passed on to customers. In several cities, residents of the outer suburbs have argued that car-free schemes mainly benefit wealthier people who live close to the centre, while those who depend on their cars to get to work are left with longer and more stressful journeys. Others point out that traffic does not simply disappear but moves to the roads around the edge of the restricted area, where it creates new problems for the people who live there.',
          },
          {
            label: 'E',
            text: 'Experience suggests that the most successful schemes are introduced in stages rather than all at once. Planners often begin with a trial, closing a single street for a few weekends and inviting residents and business owners to say what they think. Temporary benches, large plant pots and small play areas are brought in to show how the space could be used once the traffic has gone. If the trial proves popular, the changes are made permanent and gradually extended to neighbouring streets. This careful approach gives people time to adjust and makes it less likely that the whole project will be abandoned after the first complaints. Clear communication matters too. Residents who are told well in advance what will change, and why, are far more likely to accept a scheme than those who find out from a sign on the day.',
          },
          {
            label: 'F',
            text: 'Good alternatives to the car are also essential. The cities that have reduced car use most effectively have invested heavily in frequent, affordable buses and trams, as well as safe, separate lanes for bicycles. Many have also introduced exceptions to the rules. Emergency vehicles are always allowed in, while taxis for disabled passengers and deliveries at certain times of day are usually still permitted, so that the centre continues to function. Without these exceptions, critics say, car-free areas could quickly become places that only the young and healthy are able to enjoy. Some cities also run free park-and-ride services, which allow visitors from outside to leave their cars at the edge of town and complete their journey by bus.',
          },
          {
            label: 'G',
            text: 'Whether car-free centres will spread much further is difficult to predict. In a few places, schemes have been reversed after local elections, when new councils have reopened streets to traffic. A great deal depends on the size and layout of each city, on the money available for public transport, and on the willingness of local people to change habits that have been established over generations. What seems clear, however, is that the debate has shifted. The question is no longer whether cities should make room for cars, but how much room they should give them.',
          },
        ],
      },
      groups: [
        {
          kind: 'para',
          instruction: 'The text has seven paragraphs, A–G. Which paragraph contains the following information? Write the correct letter, A–G.',
          items: [
            {
              n: 28,
              text: 'an example of a prediction that turned out to be wrong',
              answer: 'C',
              quote: 'many shopkeepers predicted that their businesses would collapse',
              explain: 'Paragraf C: para pemilik toko meramalkan usaha mereka akan bangkrut, tetapi pengunjung justru bertambah. Ramalan itu ternyata salah.',
            },
            {
              n: 29,
              text: 'a reference to the effect of traffic on people’s rest',
              answer: 'B',
              quote: 'People who live beside busy roads often sleep badly',
              explain: '"Rest" di sini berarti tidur. Paragraf B menyebut warga di pinggir jalan ramai sering kurang tidur karena kebisingan.',
            },
            {
              n: 30,
              text: 'a description of how a scheme may be tested before it is fully adopted',
              answer: 'E',
              quote: 'Planners often begin with a trial, closing a single street for a few weekends',
              explain: 'Paragraf E menjelaskan uji coba: satu jalan ditutup beberapa akhir pekan sebelum perubahan dibuat permanen.',
            },
            {
              n: 31,
              text: 'a claim that some groups of people gain more than others from car-free areas',
              answer: 'D',
              quote: 'car-free schemes mainly benefit wealthier people who live close to the centre',
              explain: 'Paragraf D: warga pinggiran kota berpendapat orang kaya yang tinggal dekat pusat kota paling diuntungkan. Pengecoh F: di sana hanya disebut kekhawatiran soal kaum muda dan sehat, bukan klaim siapa yang paling diuntungkan.',
            },
            {
              n: 32,
              text: 'an account of how cities were once redesigned to suit motor vehicles',
              answer: 'A',
              quote: 'Narrow streets were widened, market squares were turned into car parks',
              explain: 'Paragraf A menggambarkan masa lalu: jalan dilebarkan dan alun-alun dijadikan tempat parkir demi mobil.',
            },
          ],
        },
        {
          kind: 'multi',
          instruction: 'Choose TWO letters, A–E.',
          n: [33, 34],
          text: 'Which TWO types of vehicle does the writer say are normally still allowed in car-free centres?',
          options: [
            'emergency vehicles',
            'residents’ own cars',
            'delivery vans at any time of day',
            'taxis carrying disabled passengers',
            'coaches bringing tourists',
          ],
          answer: ['A', 'D'],
          quotes: ['Emergency vehicles are always allowed in', 'taxis for disabled passengers and deliveries at certain times of day are usually still permitted'],
          explain:
            'Paragraf F: kendaraan darurat selalu boleh masuk, dan taksi untuk penumpang difabel biasanya masih diizinkan. Pengecoh C: pengiriman barang hanya boleh "at certain times of day", bukan kapan saja.',
        },
        {
          kind: 'mcq',
          instruction: 'Choose the correct letter, A, B, C or D.',
          items: [
            {
              n: 35,
              text: 'What did researchers discover about people who walk or cycle into town?',
              options: [
                'They spend more money per visit than drivers.',
                'They go to local shops more frequently than drivers.',
                'They prefer large shopping centres to local shops.',
                'They are mostly younger people.',
              ],
              answer: 'B',
              quote: 'pedestrians and cyclists tend to visit local shops more often than drivers do',
              explain: '"More often" = "more frequently". Pengecoh A salah karena teks justru bilang mereka biasanya membelanjakan lebih sedikit per kunjungan.',
            },
            {
              n: 36,
              text: 'What problem do delivery companies mention?',
              options: [
                'They are unable to find enough drivers.',
                'Their vans are banned from the centre completely.',
                'Their work takes longer and costs more.',
                'Their customers have started shopping online instead.',
              ],
              answer: 'C',
              quote: 'Delivery companies complain that restrictions make their work slower and more expensive',
              explain: '"Slower and more expensive" = "takes longer and costs more". B salah: paragraf F menyebut pengiriman masih boleh pada jam tertentu.',
            },
            {
              n: 37,
              text: 'What is the writer’s main point in the final paragraph?',
              options: [
                'Car-free centres will soon be found in every city.',
                'Most local people are unwilling to change their habits.',
                'The discussion is now about how much space cars should have.',
                'Car-free schemes only work in small cities.',
              ],
              answer: 'C',
              quote: 'The question is no longer whether cities should make room for cars, but how much room they should give them.',
              explain:
                'Penulis menyimpulkan perdebatannya sudah bergeser ke "seberapa banyak ruang" untuk mobil. A salah: penulis bilang sulit diprediksi. D salah: ukuran kota hanya disebut sebagai salah satu faktor.',
            },
          ],
        },
        {
          kind: 'gap',
          instruction: 'Complete the summary below. Choose ONE WORD ONLY from the text for each answer.',
          limit: { words: 1, number: false },
          title: 'Introducing a car-free scheme',
          lines: [
            'Successful schemes usually begin with a {{38}}, in which one street is closed for a few weekends and people are asked for their views. Cities that have cut car use most have also spent money on public transport and on separate {{39}} for cyclists. A number of exceptions, for example for emergency vehicles, mean that the centre is still able to {{40}}.',
          ],
          items: [
            {
              n: 38,
              answer: ['trial'],
              quote: 'Planners often begin with a trial',
              explain: 'Paragraf E: perencana biasanya memulai dengan uji coba (trial), menutup satu jalan selama beberapa akhir pekan.',
            },
            {
              n: 39,
              answer: ['lanes'],
              quote: 'as well as safe, separate lanes for bicycles',
              explain: 'Paragraf F: kota-kota itu berinvestasi pada jalur sepeda yang terpisah. "Cyclists" = "bicycles"; jawabannya "lanes".',
            },
            {
              n: 40,
              answer: ['function'],
              quote: 'so that the centre continues to function',
              explain: 'Pengecualian itu membuat pusat kota tetap bisa berfungsi (function). "Is still able to" = "continues to".',
            },
          ],
        },
      ],
    },
  ],
}
