"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

const RAW_SCHEDULE = [
  { start: '10:00 AM', end: '10:15 AM', title: 'Introduction & Welcome' },
  { start: '10:15 AM', end: '10:20 AM', title: 'Conquest Address' },
  { start: '10:20 AM', end: '10:35 AM', title: 'BITSian Leadership Address' },
  { start: '10:35 AM', end: '10:40 AM', title: 'Buffer' },
  { start: '10:40 AM', end: '11:40 AM', title: 'Slot 1 – Pitching (4 Startups)' },
  { start: '11:40 AM', end: '12:00 PM', title: 'WestBridge Capital Keynote Address' },
  { start: '12:05 PM', end: '01:05 PM', title: 'Panel 1' },
  { start: '01:10 PM', end: '01:15 PM', title: 'BITSAA Video' },
  { start: '01:15 PM', end: '01:30 PM', title: 'Buffer' },
  { start: '01:30 PM', end: '02:15 PM', title: 'Lunch + Networking Break' },
  { start: '02:15 PM', end: '02:30 PM', title: 'Buffer' },
  { start: '02:15 PM', end: '03:15 PM', title: 'Slot 2 – Pitching (3 Startups)' },
  { start: '03:15 PM', end: '03:50 PM', title: 'Fireside Chat - Prashant Pitti' },
  { start: '03:50 PM', end: '04:00 PM', title: 'Break' },
  { start: '04:00 PM', end: '05:15 PM', title: 'Slot 3 – Pitching (5 Startups)' },
  { start: '05:15 PM', end: '05:55 PM', title: 'Fireside Chat - Sudhir Sethi' },
  { start: '06:00 PM', end: '06:15 PM', title: 'Closure + Announcements + Awards' },
]

export default function SchedulePage() {
  const schedule = RAW_SCHEDULE.map(s => ({ ...s, startLabel: s.start, endLabel: s.end }))

  return (
    <main className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <Card className="border border-neutral-800/70 rounded-2xl" style={{ background: 'linear-gradient(180deg, rgba(20,20,20,0.92) 0%, rgba(10,10,10,0.92) 100%)', boxShadow: '0 0 36px rgba(255,114,61,0.30)' }}>
          <CardHeader className="pb-2">
            <CardTitle className="uppercase tracking-wide bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent text-2xl md:text-3xl" style={{ fontFamily: 'var(--font-heading)' }}>Full Day Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative w-full overflow-x-auto">
              <Table>
                <caption className="mt-2 text-sm text-neutral-400">All times are local.</caption>
                <TableHeader>
                  <TableRow className="border-neutral-800/80">
                    <TableHead className="text-neutral-300 uppercase tracking-wide text-lg" style={{ fontFamily: 'var(--font-heading)' }}>Time</TableHead>
                    <TableHead className="text-neutral-300 uppercase tracking-wide text-lg" style={{ fontFamily: 'var(--font-heading)' }}>Session Title</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {schedule.map((session, idx) => (
                    <TableRow key={idx} className="hover:bg-neutral-900/60 border-neutral-800/70">
                      <TableCell className="text-neutral-300 py-3">
                        <span className="px-2 py-1 rounded-md bg-neutral-800/60 font-mono text-neutral-200">{session.startLabel}</span>
                        <span className="mx-2 text-neutral-500">–</span>
                        <span className="px-2 py-1 rounded-md bg-neutral-800/60 font-mono text-neutral-200">{session.endLabel}</span>
                      </TableCell>
                      <TableCell className="text-white py-3">
                        <div className="flex items-center gap-2"><span>{session.title}</span></div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
} 