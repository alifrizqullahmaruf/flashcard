import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Layers } from 'lucide-react'
import CardGroups from '@/components/learn/CardGroups'
import { EN_GROUPS } from '@/lib/en/card-groups'
import { groupsFor } from '@/lib/learn/card-groups'
import CardStats from '@/components/de/CardStats'
import { getEnCategory } from '@/lib/en/content'
import { EN_LEVELS } from '@/lib/en/levels'

export default async function EnCategoryPage({ params }: { params: Promise<{ level: string; cat: string }> }) {
  const { level, cat } = await params
  const lv = EN_LEVELS.find((l) => l.id === level)
  if (!lv) notFound()
  const c = getEnCategory(lv.id, cat)
  if (!c?.words.length) notFound()

  return (
    <div className="flex flex-col gap-4">
      <Link href="/en/kartu" className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} strokeWidth={2.6} />
        Kartu
      </Link>
      <div className="flex items-center gap-3">
        <Layers size={22} />
        <div>
          <p className="de-label">
            {lv.label} · {c.titleDe}
          </p>
          <h1 className="font-display font-extrabold text-2xl leading-tight">{c.title}</h1>
        </div>
      </div>
      <CardStats level={lv.id} cat={c} />
      <CardGroups course="en" level={lv.id} cat={c} groups={groupsFor(EN_GROUPS, lv.id, c.slug)} />
    </div>
  )
}
