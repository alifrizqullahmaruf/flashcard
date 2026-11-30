import { Clock } from 'lucide-react'
import { Heading, ListCard } from '@/components/learn/ui'
import { Disclaimer } from './Disclaimer'

/** Honest placeholder for parts of Klar English that are planned but not built yet (same page frame as Klar Deutsch). */
export function ComingSoon({ label, title, subtitle, items }: { label: string; title: string; subtitle?: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-5">
      <Heading label={label} title={title} subtitle={subtitle} />
      <section className="flex flex-col gap-3">
        <p className="de-label flex items-center gap-1">
          <Clock size={11} />
          Segera hadir
        </p>
        <ListCard>
          {items.map((x) => (
            <div key={x} className="px-4 py-3 text-sm">
              {x}
            </div>
          ))}
        </ListCard>
      </section>
      <Disclaimer />
    </div>
  )
}
