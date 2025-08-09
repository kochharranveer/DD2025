"use client"

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ScrollArea } from '@/components/ui/scroll-area'

 type Attendee = {
  id: number
  name: string
  company: string
  designation?: string
  linkedinUrl?: string
  email: string
  checkedIn: boolean
}

export default function AttendeesPage() {
  const [attendees, setAttendees] = useState<Attendee[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [onlyAwaiting, setOnlyAwaiting] = useState(false)
  const [animatedCount, setAnimatedCount] = useState(0)

  const fetchAttendees = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/sheets')
      const data = await res.json()
      setAttendees((data.attendees || []) as Attendee[])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAttendees() }, [])

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim()
    return attendees.filter(a => {
      if (onlyAwaiting && a.checkedIn) return false
      if (!q) return true
      return [a.name, a.company, a.designation, a.email].some(x => (x || '').toLowerCase().includes(q))
    })
  }, [attendees, query, onlyAwaiting])

  const showCount = filtered.length > 100
  useEffect(() => {
    if (!showCount) return setAnimatedCount(0)
    const end = filtered.length
    const duration = 800
    const startTs = performance.now()
    const animate = (t: number) => {
      const p = Math.min(1, (t - startTs) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setAnimatedCount(Math.floor(end * eased))
      if (p < 1) requestAnimationFrame(animate)
    }
    const raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [showCount, filtered.length])

  return (
    <main className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">All Attendees</h1>
          <Link href="/" className="text-sm text-neutral-300 hover:text-white">← Back to Home</Link>
        </div>

        <Card className="border-0 bg-[#0D0D0D]/80">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <CardTitle className="text-neutral-200">Directory</CardTitle>
              {showCount && (
                <span className="inline-flex items-center rounded-full bg-neutral-800/70 px-2 py-0.5 text-xs text-neutral-200">{animatedCount}</span>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between mb-4">
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search name, company, designation, email"
                className="w-full md:w-1/2 rounded-md bg-neutral-900 border border-neutral-800 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-neutral-700"
              />
              <label className="inline-flex items-center gap-2 text-sm text-neutral-300">
                <input type="checkbox" checked={onlyAwaiting} onChange={e => setOnlyAwaiting(e.target.checked)} />
                Show only awaiting check-in
              </label>
            </div>

            <div className="relative w-full overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-neutral-300">Name</TableHead>
                    <TableHead className="text-neutral-300">Company</TableHead>
                    <TableHead className="text-neutral-300">Designation</TableHead>
                    <TableHead className="text-neutral-300">LinkedIn</TableHead>
                    <TableHead className="text-neutral-300">Email</TableHead>
                    <TableHead className="text-neutral-300">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-8 text-center text-neutral-400">Loading...</TableCell>
                    </TableRow>
                  ) : filtered.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="py-8 text-center text-neutral-400">No attendees found</TableCell>
                    </TableRow>
                  ) : (
                    filtered.map(a => (
                      <TableRow key={a.id} className="hover:bg-neutral-900/60 border-neutral-800">
                        <TableCell className="text-white font-medium">{a.name}</TableCell>
                        <TableCell className="text-neutral-300">{a.company}</TableCell>
                        <TableCell className="text-neutral-300">{a.designation || '-'}</TableCell>
                        <TableCell className="text-neutral-300">
                          {a.linkedinUrl ? <a href={a.linkedinUrl} target="_blank" className="text-blue-400 hover:underline">Link</a> : '-'}
                        </TableCell>
                        <TableCell className="text-neutral-300">{a.email}</TableCell>
                        <TableCell className="text-neutral-300">{a.checkedIn ? 'Checked-in' : 'Awaiting'}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  )
} 