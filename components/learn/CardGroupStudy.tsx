import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import CardStats from '@/components/de/CardStats'
import CardStudy from '@/components/de/CardStudy'
import type { Category } from '@/lib/de/content'
import type { CourseId } from '@/lib/learn/keys'

export default function CardGroupStudy({ course, level, levelLabel, selection, group, title }: {
  course: CourseId
  level: string
  levelLabel: string
  selection: Category
  group: string
  title: string
}) {
  const parent = `/${course}/kartu/${level}/${selection.slug}`
  return (
    <div className="flex flex-col gap-4">
      <Link href={parent} className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit">
        <ArrowLeft size={16} /> {selection.title}
      </Link>
      <div>
        <p className="de-label">
          {levelLabel} · <span lang={course}>{selection.titleDe}</span> · {selection.words.length} {level === 'kana' ? 'kartu' : 'kata'}
        </p>
        <h1 className="font-display font-extrabold text-2xl leading-tight">{title}</h1>
      </div>
      <CardStats level={level} cat={selection} />
      <CardStudy key={`${parent}/${group}`} level={level} cat={selection} subset={group !== 'semua'} />
    </div>
  )
}
