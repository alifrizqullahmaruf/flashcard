/**
 * Set 2, Part 4 — a lecture on the history of cycling in European cities:
 * early machines, social effects, decline with the car, and the return of cycling.
 * Written for Klar English.
 */
import type { Part } from './types'

export const PART: Part = {
  n: 4,
  context:
    'Kuliah singkat tentang sejarah bersepeda di kota-kota Eropa: sepeda generasi awal, dampak sosialnya, kemunduran karena mobil, dan kebangkitan kembali lewat infrastruktur, kebijakan, dan kesehatan.',
  speakers: {
    lecturer: { name: 'Lecturer', voice: 'f1' },
  },
  groups: [
    {
      kind: 'gap',
      instruction: 'Complete the notes below.',
      limit: { words: 1, number: false },
      title: 'The bicycle in European cities',
      lines: [
        '# Early machines',
        'Machine | Design | Notes',
        'boneshaker | heavy frame; wheels made of {{31}} | very uncomfortable on rough streets',
        'high-wheeler | very large front wheel | riders often thrown over the {{32}}',
        'safety bicycle | wheels of equal size; power taken to rear wheel by a {{33}} | air-filled tyres added soon after',
        '# Social effects of cheaper bicycles',
        '- women: the bicycle gave them a new sense of {{34}}',
        '- workers: no longer had to live close to the {{35}}',
        '# Decline (after the Second World War)',
        '- cycling associated with {{36}}',
        '- much of the space once used by cyclists given over to {{37}}',
        '# The return of cycling',
        '- 1970s: rising oil prices; campaigns against road {{38}}, especially of children',
        '- infrastructure: lanes physically {{39}} from motor traffic; safer junctions; secure places to leave bikes',
        '- policy: lower speed limits, some streets closed to through traffic, bike-hire schemes',
        '- health: better fitness, lower risk of heart disease, and benefits for {{40}} health (cyclists report less stress)',
      ],
      items: [
        {
          n: 31,
          answer: ['wood'],
          explain:
            'Rangkanya biasanya dari besi, tetapi "the wheels were made of wood". Jangan tertukar dengan "iron" yang dipakai untuk rangka dan pelapis roda.',
        },
        {
          n: 32,
          answer: ['handlebars', 'handlebar'],
          explain: 'Jika roda depan menabrak batu, pengendara "was thrown forward over the handlebars".',
        },
        {
          n: 33,
          answer: ['chain'],
          explain:
            'Pedal tidak lagi menempel di roda depan; pedal memutar "a chain, and the chain drove the back wheel".',
        },
        {
          n: 34,
          answer: ['independence'],
          explain: 'Para penulis saat itu menggambarkan sepeda memberi perempuan "a new sense of independence".',
        },
        {
          n: 35,
          answer: ['factories', 'factory'],
          explain:
            'Sebelumnya buruh harus tinggal dalam jarak jalan kaki dari "the factories where they worked"; dengan sepeda mereka bisa tinggal lebih jauh.',
        },
        {
          n: 36,
          answer: ['poverty'],
          explain:
            'Sepeda dianggap ketinggalan zaman, dan lebih buruk lagi "people associated it with poverty" (dinaiki oleh yang tidak mampu beli mobil).',
        },
        {
          n: 37,
          answer: ['parking'],
          explain: 'Ruang yang dulu dipakai pesepeda "was given over to parking" (diambil untuk parkir mobil).',
        },
        {
          n: 38,
          answer: ['deaths'],
          explain:
            'Para orang tua berkampanye "against road deaths, particularly the deaths of children". Kata "deaths" (jamak) yang terdengar.',
        },
        {
          n: 39,
          answer: ['separated'],
          explain:
            'Garis cat di jalan saja tidak cukup; yang berhasil adalah "lanes that are physically separated from motor traffic".',
        },
        {
          n: 40,
          answer: ['mental'],
          explain:
            'Selain kebugaran fisik dan jantung, peneliti menemukan manfaat untuk "mental health": pesepeda melaporkan stres lebih rendah.',
        },
      ],
    },
  ],
  script: [
    {
      who: 'narrator',
      text: 'Part 4. You will hear a lecturer giving a talk about the history of cycling in European cities. First, you have some time to look at questions 31 to 40.',
    },
    { pause: 30 },
    { who: 'narrator', text: 'Now listen carefully and answer questions 31 to 40.' },
    {
      who: 'lecturer',
      text: 'Good morning, everyone. In this series we’ve been looking at how people move around cities, and today I want to focus on the bicycle. It’s a machine that has been fashionable, then almost forgotten, then fashionable again, and its story tells us a great deal about how European cities have changed.',
    },
    {
      who: 'lecturer',
      text: 'The first bicycles with pedals appeared in the second half of the nineteenth century. They were heavy machines. The frame was usually made of iron, but the wheels were made of wood, with a band of iron around the outside instead of a tyre.',
      q: [31],
    },
    {
      who: 'lecturer',
      text: 'On the stone streets of the time, riding one was extremely uncomfortable, which is why people in Britain gave it the nickname the boneshaker.',
    },
    {
      who: 'lecturer',
      text: 'Next came what we now call the high-wheeler, with an enormous front wheel and a tiny one at the back. The pedals were attached directly to the front wheel, so the bigger the wheel, the faster you could go. But the rider sat very high up, and if the front wheel hit a stone or a hole in the road, the machine stopped suddenly and the rider was thrown forward over the handlebars.',
      q: [32],
    },
    {
      who: 'lecturer',
      text: 'Not surprisingly, these machines were ridden mostly by daring young men with money to spare. They were not a practical way for ordinary people to get to work.',
    },
    {
      who: 'lecturer',
      text: 'The real breakthrough came towards the end of the century, with what was called the safety bicycle. Its two wheels were the same size, and the pedals were no longer fixed to the front wheel. Instead, they turned a chain, and the chain drove the back wheel.',
      q: [33],
    },
    {
      who: 'lecturer',
      text: 'Shortly afterwards, tyres filled with air replaced solid ones, and riding became far more comfortable. In essence, this is the same bicycle that most of us still ride today.',
    },
    {
      who: 'lecturer',
      text: 'As production increased, prices fell, and by the early twentieth century a bicycle was within reach of ordinary working people. This had two important social effects. The first concerned women. The bicycle allowed women to travel on their own, without a companion and without a carriage, and many writers at the time described it as giving women a new sense of independence.',
      q: [34],
    },
    {
      who: 'lecturer',
      text: 'It even played a part in changing what women wore, because long, heavy skirts were simply impractical on a bicycle.',
    },
    {
      who: 'lecturer',
      text: 'The second effect was on working people more generally. Before the bicycle, most workers had to live within walking distance of the factories where they worked, often in crowded housing with very little light or fresh air. Now they could live further out, in cleaner and cheaper areas, and ride in each morning.',
      q: [35],
    },
    {
      who: 'lecturer',
      text: 'So for the first half of the twentieth century, bicycles were everywhere in European cities. In many places they were the most common way of getting to work. What happened next? The short answer is the private car.',
    },
    {
      who: 'lecturer',
      text: 'In the decades after the Second World War, car ownership rose quickly, and planners redesigned cities around the car. The bicycle began to look old-fashioned. Worse than that, people associated it with poverty. A bicycle was what you rode if you couldn’t afford anything better.',
      q: [36],
    },
    {
      who: 'lecturer',
      text: 'And physically, cyclists were squeezed out. Roads were widened, and much of the space that people had once cycled on was given over to parking.',
      q: [37],
    },
    {
      who: 'lecturer',
      text: 'Cycling became more dangerous, so fewer people did it, and that in turn made it seem even less normal. By the late nineteen sixties, in many cities, cycling to work had become quite rare.',
    },
    {
      who: 'lecturer',
      text: 'The revival began, in some countries, in the nineteen seventies, and two things came together. One was a sudden rise in the price of oil, which made people question how much they depended on the car. The other was public anger. In some countries, parents organised campaigns against road deaths, particularly the deaths of children, and these campaigns put real pressure on governments.',
      q: [38],
    },
    {
      who: 'lecturer',
      text: 'So what did cities actually do? The first answer is infrastructure. It turns out that painting a line on the road doesn’t persuade many people to start cycling. What works is lanes that are physically separated from motor traffic, by a kerb or a row of trees, together with safer junctions and plenty of secure places to leave a bike.',
      q: [39],
    },
    {
      who: 'lecturer',
      text: 'The second answer is policy. Many cities have lowered speed limits in residential areas, closed some central streets to through traffic, and introduced public bike-hire schemes. More recently, electric bikes have also made cycling possible for older people and for those who live on steep hills.',
    },
    {
      who: 'lecturer',
      text: 'Finally, there’s health, which has become one of the strongest arguments that governments use. Regular cycling clearly improves physical fitness and lowers the risk of heart disease. But what’s interesting is that researchers keep finding benefits for mental health as well. People who cycle to work tend to report lower levels of stress than people who drive.',
      q: [40],
    },
    {
      who: 'lecturer',
      text: 'So the story of the bicycle isn’t simply one of decline and recovery. What it really shows is that the way people travel depends less on personal taste than on the choices that cities make. Next week, we’ll look at the history of the city bus.',
    },
    { who: 'narrator', text: 'That is the end of Part 4. You now have some time to check your answers.' },
    { pause: 10 },
  ],
}
