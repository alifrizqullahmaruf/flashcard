/** Download an exam date as a calendar file (works on iOS/Android/desktop). */
export function downloadExamIcs(title: string, date: string, description = '') {
  if (typeof document === 'undefined') return
  const start = date.replace(/-/g, '')
  const endDate = new Date(`${date}T12:00:00`)
  endDate.setDate(endDate.getDate() + 1)
  const end = endDate.toLocaleDateString('sv').replace(/-/g, '')
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Klar//Exam//ID',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:klar-${start}-${Date.now()}@klar.app`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${start}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${esc(title)}`,
    `DESCRIPTION:${esc(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'klar-tes.ics'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
