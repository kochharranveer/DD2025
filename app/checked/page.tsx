"use client"

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

type Attendee = {
  id: number
  name: string
  company: string
  designation?: string
  linkedinUrl?: string
  email: string
  checkedIn: boolean
}

type SortField = 'name' | 'company' | 'designation' | 'email'
 type SortDirection = 'asc' | 'desc'

export default function CheckedInAttendeesPage() {
  const [attendees, setAttendees] = useState<Attendee[]>([])
  const [loading, setLoading] = useState(true)
  const [sortField, setSortField] = useState<SortField>('name')
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [animatedCount, setAnimatedCount] = useState(0)

  const fetchAttendees = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/sheets')
      const data = await response.json()
      setAttendees((data.attendees || []) as Attendee[])
    } catch (error) {
      console.error('Error fetching attendees:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAttendees() }, [])

  const checkedInAttendees = useMemo(() => attendees.filter(a => a.checkedIn), [attendees])
  const showCount = checkedInAttendees.length > 100

  useEffect(() => {
    if (!showCount) return setAnimatedCount(0)
    const end = checkedInAttendees.length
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
  }, [showCount, checkedInAttendees.length])

  const sortedAttendees = useMemo(() => {
    const sorted = [...checkedInAttendees].sort((a, b) => {
      const aValue = (a[sortField] || '').toString().toLowerCase()
      const bValue = (b[sortField] || '').toString().toLowerCase()
      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1
      return 0
    })
    return sorted
  }, [checkedInAttendees, sortField, sortDirection])

  const toggleSort = (field: SortField) => {
    if (field === sortField) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const SortIcon = ({ field }: { field: SortField }) => {
    if (field !== sortField) return <ArrowUpDown className="h-4 w-4 text-neutral-500" />
    return sortDirection === 'asc' ? (
      <ArrowUp className="h-4 w-4 text-neutral-300" />
    ) : (
      <ArrowDown className="h-4 w-4 text-neutral-300" />
    )
  }

  return (
    <main className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <div className="flex items-center justify-center">
          <h1 className="uppercase tracking-wide bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent text-3xl md:text-4xl" style={{ fontFamily: 'var(--font-heading)' }}>Checked-in Attendees</h1>
        </div>

        <Card className="border border-neutral-800/70 rounded-2xl transition-transform hover:-translate-y-0.5" style={{ background: 'linear-gradient(180deg, rgba(20,20,20,0.92) 0%, rgba(10,10,10,0.92) 100%)', boxShadow: '0 0 40px rgba(255,114,61,0.30)' }}>
          <CardHeader className="pb-2">
            <div className="flex items-center gap-3">
              <CardTitle className="text-neutral-200 uppercase tracking-wide text-lg md:text-xl" style={{ fontFamily: 'var(--font-heading)' }}>Checked-in</CardTitle>
              {showCount && (
                <span className="inline-flex items-center rounded-full bg-neutral-800/70 px-2 py-0.5 text-xs text-neutral-200">{animatedCount}</span>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative w-full overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-neutral-300 uppercase tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
                      <button className="inline-flex items-center gap-1" onClick={() => toggleSort('name')}>
                        Name <SortIcon field="name" />
                      </button>
                    </TableHead>
                    <TableHead className="text-neutral-300 uppercase tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
                      <button className="inline-flex items-center gap-1" onClick={() => toggleSort('company')}>
                        Company <SortIcon field="company" />
                      </button>
                    </TableHead>
                    <TableHead className="text-neutral-300 uppercase tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>
                      <button className="inline-flex items-center gap-1" onClick={() => toggleSort('designation')}>
                        Designation <SortIcon field="designation" />
                      </button>
                    </TableHead>
                    <TableHead className="text-neutral-300 uppercase tracking-wide" style={{ fontFamily: 'var(--font-heading)' }}>LinkedIn</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow><TableCell colSpan={4} className="py-8 text-center text-neutral-400">Loading...</TableCell></TableRow>
                  ) : sortedAttendees.length === 0 ? (
                    <TableRow><TableCell colSpan={4} className="py-8 text-center text-neutral-400">No attendees checked in yet</TableCell></TableRow>
                  ) : (
                    sortedAttendees.map((a) => (
                      <TableRow key={a.id} className="hover:bg-neutral-900/60 border-neutral-800/70">
                        <TableCell className="text-white font-medium">{a.name}</TableCell>
                        <TableCell className="text-neutral-300">{a.company}</TableCell>
                        <TableCell className="text-neutral-300">{a.designation || '-'}</TableCell>
                        <TableCell className="text-neutral-300">{a.linkedinUrl ? (<a href={a.linkedinUrl} target="_blank" className="text-blue-400 hover:underline">Open</a>) : '-'}</TableCell>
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
