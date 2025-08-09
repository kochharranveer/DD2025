'use client'

import * as React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ScrollArea } from '@/components/ui/scroll-area'
import { CheckCircle, Clock, Users, ExternalLink, Loader2, RefreshCw } from 'lucide-react'

// --- Configurable Event Details (edit as needed) ---
const EVENT = {
  title: 'Conquest Demo Day 2025',
  date: '10th August 2025',
  location: 'Taj MG Road, Bangalore',
  accent: '#ff723d',
  heroImage: '/demoday-hero.png',
}
// ---------------------------------------------------

// Schedule for preview
const RAW_SCHEDULE = [
  { start: '10:00 AM', end: '10:15 AM', title: 'Introduction & Welcome', speakers: 'Event Host' },
  { start: '10:15 AM', end: '10:20 AM', title: 'Conquest Address', speakers: 'Conquest Team' },
  { start: '10:20 AM', end: '10:35 AM', title: 'BITSian Leadership Address', speakers: 'BITS Leadership' },
  { start: '10:35 AM', end: '10:40 AM', title: 'Buffer', speakers: '—' },
  { start: '10:40 AM', end: '11:40 AM', title: 'Slot 1 – Pitching (4 Startups)', speakers: 'Startup Batch 1' },
  { start: '11:40 AM', end: '12:00 PM', title: 'WestBridge Capital Keynote Address', speakers: 'WestBridge Capital' },
  { start: '12:05 PM', end: '01:05 PM', title: 'Panel 1', speakers: 'Industry Panel' },
  { start: '01:10 PM', end: '01:15 PM', title: 'BITSAA Video', speakers: 'BITSAA' },
  { start: '01:15 PM', end: '01:30 PM', title: 'Buffer', speakers: '—' },
  { start: '01:30 PM', end: '02:15 PM', title: 'Lunch + Networking Break', speakers: '—' },
  { start: '02:15 PM', end: '02:30 PM', title: 'Buffer', speakers: '—' },
  { start: '02:15 PM', end: '03:15 PM', title: 'Slot 2 – Pitching (3 Startups)', speakers: 'Startup Batch 2' },
  { start: '03:15 PM', end: '03:50 PM', title: 'Fireside Chat - Prashant Pitti', speakers: 'Prashant Pitti' },
  { start: '03:50 PM', end: '04:00 PM', title: 'Break', speakers: '—' },
  { start: '04:00 PM', end: '05:15 PM', title: 'Slot 3 – Pitching (5 Startups)', speakers: 'Startup Batch 3' },
  { start: '05:15 PM', end: '05:55 PM', title: 'Fireside Chat - Sudhir Sethi', speakers: 'Sudhir Sethi' },
  { start: '06:00 PM', end: '06:15 PM', title: 'Closure + Announcements + Awards', speakers: 'Event Host' },
]

type Attendee = {
  id: number
  name: string
  company: string
  designation?: string
  linkedinUrl?: string
  email: string
  checkedIn: boolean
}

function minutesUntil(start: string, now: Date) {
  const [time, meridiem] = start.split(' ')
  const [hh, mm] = time.split(':')
  let hours = parseInt(hh, 10)
  const minutes = parseInt(mm, 10)
  if (meridiem.toUpperCase() === 'PM' && hours !== 12) hours += 12
  if (meridiem.toUpperCase() === 'AM' && hours === 12) hours = 0
  const target = new Date(now)
  target.setHours(hours, minutes, 0, 0)
  return Math.max(0, Math.round((target.getTime() - now.getTime()) / 60000))
}

export default function HomePage() {
  const [attendees, setAttendees] = useState<Attendee[]>([])
  const [loading, setLoading] = useState(true)

  const fetchAttendees = async () => {
    try {
      setLoading(true)
      const res = await fetch('/api/sheets')
      const data = await res.json()
      setAttendees((data.attendees || []) as Attendee[])
    } catch (e) {
      console.error('Failed to load attendees', e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAttendees()
  }, [])

  const checkedIn = useMemo(() => attendees.filter(a => a.checkedIn), [attendees])
  const awaiting = useMemo(() => attendees.filter(a => !a.checkedIn), [attendees])

  // Determine current/next sessions based on time now
  const now = new Date()
  const schedule = RAW_SCHEDULE.map((s) => ({
    ...s,
    startLabel: s.start,
    endLabel: s.end,
  }))

  const current = undefined as undefined | (typeof schedule)[number]
  const next = schedule[0]

  return (
    <main className="min-h-screen w-full bg-black text-white">
      {/* Floating background blobs - MAIN BACKGROUND LAYER */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        {/* Main silver gradient background for entire page */}
        <div className="absolute inset-0 opacity-15" style={{ background: 'radial-gradient(circle at 50% 30%, rgba(200,200,200,0.25), transparent 50%)' }} />
        <div className="absolute -top-40 -left-40 h-[32rem] w-[32rem] rounded-full blur-3xl opacity-25 animate-pulse" style={{ background: 'radial-gradient(closest-side, rgba(200,200,200,0.25), transparent)' }} />
        <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-20 animate-pulse" style={{ background: 'radial-gradient(closest-side, rgba(190,190,190,0.2), transparent)' }} />
        <div className="absolute bottom-0 left-1/4 h-[24rem] w-[24rem] rounded-full blur-3xl opacity-15 animate-pulse" style={{ background: 'radial-gradient(closest-side, rgba(210,210,210,0.18), transparent)' }} />
        {/* Subtle diagonal grid overlay */}
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.12) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            </div>

      {/* Top header nav */}
      <nav className="mx-auto max-w-6xl px-4 pt-2 pb-0">
        <div className="mx-auto flex w-full items-center justify-center gap-6 rounded-full border border-neutral-800/60 bg-black/30 backdrop-blur-md px-6 py-3 shadow-[0_0_30px_rgba(255,114,61,0.12)]">
          <a href="https://demoday.conquestbits.org" target="_blank" rel="noopener noreferrer" className="text-sm md:text-base uppercase tracking-wide text-neutral-300 hover:text-white transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>About Demo Day</a>
          <span className="text-neutral-700">|</span>
          <a href="https://conquestbits.org" target="_blank" rel="noopener noreferrer" className="text-sm md:text-base uppercase tracking-wide text-neutral-300 hover:text-white transition-colors" style={{ fontFamily: 'var(--font-heading)' }}>About Conquest</a>
          </div>
      </nav>

      {/* Hero (formatted like provided snippet) */}
      <section className="relative flex h-[450px] w-full flex-col items-center justify-center overflow-hidden rounded-lg pb-[7.5%]">
        <Image src="/demoday-hero.png" alt="Conquest Logo" width={640} height={256} className="mb-4 w-40 md:w-56" />
        <span className="pointer-events-none whitespace-pre-wrap bg-gradient-to-b from-white to-gray-500 bg-clip-text text-center text-6xl md:text-8xl font-bold leading-none text-transparent uppercase" style={{ fontFamily: 'var(--font-heading)' }}>
          DEMO DAY
        </span>
        <h2 className="mt-4 text-neutral-400 text-lg text-center px-4 break-words" style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}>
          {EVENT.date} | {EVENT.location}
        </h2>
      </section>

      {/* Live Cards */}
      <div className="mx-auto max-w-6xl px-4 -mt-20 pb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Current Session */}
          <Card className="border border-neutral-800/70 rounded-2xl transition-transform hover:-translate-y-0.5" style={{ background: 'linear-gradient(180deg, rgba(20,20,20,0.92) 0%, rgba(10,10,10,0.92) 100%)', boxShadow: '0 0 40px rgba(255,114,61,0.30)' }}>
            <CardHeader className="pb-2">
              <CardTitle className="text-neutral-200 uppercase tracking-wide text-lg md:text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
                  Current Session
                </CardTitle>
              </CardHeader>
            <CardContent className="space-y-3">
                {current ? (
                <div className="rounded-lg border border-neutral-800 p-4">
                  <div className="text-xl font-semibold text-white" style={{ fontFamily: 'var(--font-body)' }}>{current.title}</div>
                  <div className="mt-1 text-neutral-300">{current.speakers}</div>
                  <div className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-300">
                        <span>{current.startLabel} – {current.endLabel}</span>
                    </div>
                  </div>
                ) : (
                <div className="text-neutral-400 text-center py-8">Waiting for the first session to start.</div>
                )}
              </CardContent>
            </Card>

          {/* Next Session */}
          <Card className="border border-neutral-800/70 rounded-2xl transition-transform hover:-translate-y-0.5" style={{ background: 'linear-gradient(180deg, rgba(20,20,20,0.92) 0%, rgba(10,10,10,0.92) 100%)', boxShadow: '0 0 40px rgba(255,114,61,0.30)' }}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <CardTitle className="text-neutral-200 uppercase tracking-wide text-lg md:text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
                  Next Session
                </CardTitle>
                <Link href="/schedule" className="text-xs md:text-sm text-neutral-300 hover:text-white underline underline-offset-4">View schedule</Link>
              </div>
              </CardHeader>
            <CardContent className="space-y-3">
                {next ? (
                <div className="rounded-lg border border-neutral-800 p-4">
                  <div className="text-xl font-semibold text-white" style={{ fontFamily: 'var(--font-body)' }}>{next.title}</div>
                  <div className="mt-1 text-neutral-300">{next.speakers}</div>
                  <div className="mt-3 inline-flex items-center gap-2 text-sm text-neutral-300">
                      <span>{next.startLabel} – {next.endLabel}</span>
                    <Separator orientation="vertical" className="h-4 mx-2" />
                    <span className="text-[color:var(--accent,#ff723d)]" style={{ ['--accent' as any]: EVENT.accent }}>{minutesUntil(next.start, now)} min</span>
                    <Separator orientation="vertical" className="h-4 mx-2" />
                    <Link href="/schedule" className="underline underline-offset-4 text-neutral-300 hover:text-white">View full schedule</Link>
                    </div>
                  </div>
                ) : (
                <div className="text-neutral-400 text-center py-8">No upcoming sessions.</div>
                )}
              </CardContent>
            </Card>
          </div>

        {/* Attendee Management */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Checked-in */}
          <Link href="/checked" className="group block">
            <Card className="border border-neutral-800/70 rounded-2xl transition-colors hover:border-neutral-700 transition-transform hover:-translate-y-0.5" style={{ background: 'linear-gradient(180deg, rgba(20,20,20,0.92) 0%, rgba(10,10,10,0.92) 100%)', boxShadow: '0 0 55px rgba(255,114,61,0.34)' }}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="group-hover:text-white transition-colors uppercase tracking-wide text-lg md:text-xl" style={{ color: '#d1d5db', fontFamily: 'var(--font-heading)' }}>
                    Checked-in Attendees
                  </CardTitle>
                  <span className="text-xs md:text-sm text-neutral-300 underline underline-offset-4">View →</span>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-2">
                    {loading && (
                  <div className="flex items-center justify-center py-8">
                        <Loader2 className="h-6 w-6 animate-spin text-neutral-400" />
                      </div>
                    )}
                    {!loading && checkedIn.length === 0 && (
                      <div className="text-center py-8 text-neutral-400">No attendees checked in yet</div>
                    )}
                    {!loading && checkedIn.slice(0, 10).map((attendee) => (
                      <div key={attendee.id} className="flex items-center justify-between rounded-lg border border-neutral-800 bg-neutral-900/50 p-3 hover:bg-neutral-900/80 transition-colors">
                            <div className="flex items-center gap-3">
                          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: EVENT.accent }} />
                              <div>
                                <div className="font-medium text-white">{attendee.name}</div>
                            <div className="text-xs text-neutral-400">{[attendee.company, attendee.designation].filter(Boolean).join(' · ')}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                  </ScrollArea>
              </CardContent>
            </Card>
          </Link>

          {/* Awaiting */}
          <Card className="border border-neutral-800/70 rounded-2xl transition-transform hover:-translate-y-0.5" style={{ background: 'linear-gradient(180deg, rgba(20,20,20,0.92) 0%, rgba(10,10,10,0.92) 100%)', boxShadow: '0 0 40px rgba(255,114,61,0.30)' }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                <CardTitle className="text-neutral-200 uppercase tracking-wide text-lg md:text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
                    Awaiting Check-in
                  </CardTitle>
                <button onClick={fetchAttendees} className="p-2 rounded-md hover:bg-neutral-800 transition-colors" aria-label="Refresh">
                  <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-2">
                  {loading && (
                  <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-6 w-6 animate-spin text-neutral-400" />
                  </div>
                  )}
                  {!loading && awaiting.length === 0 && (
                    <div className="text-center py-8 text-neutral-400">All attendees checked in!</div>
                  )}
                  {!loading && awaiting.slice(0, 10).map((attendee) => (
                    <div key={attendee.id} className="flex items-center justify-between rounded-lg border border-neutral-800 bg-neutral-900/50 p-3 hover:bg-neutral-900/80 transition-colors">
                            <div className="flex items-center gap-3">
                        <div className="h-2 w-2 rounded-full bg-neutral-500" />
                              <div>
                                <div className="font-medium text-white">{attendee.name}</div>
                          <div className="text-xs text-neutral-400">{[attendee.company, attendee.designation].filter(Boolean).join(' · ')}</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                  </ScrollArea>
              </CardContent>
            </Card>
          </div>

        {/* Schedule moved to /schedule */}

        {/* Startups Pitching Today */}
        <Card className="border border-neutral-800/70 rounded-2xl transition-transform hover:-translate-y-0.5" style={{ background: 'linear-gradient(180deg, rgba(20,20,20,0.92) 0%, rgba(10,10,10,0.92) 100%)', boxShadow: '0 0 40px rgba(255,114,61,0.30)' }}>
          <CardHeader className="pb-2">
            <CardTitle className="uppercase tracking-wide bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent text-2xl md:text-3xl" style={{ fontFamily: 'var(--font-heading)' }}>Startups Pitching Today</CardTitle>
            <div className="mt-1">
              <Link href="/startups" className="text-sm text-neutral-300 hover:text-white underline underline-offset-4">View all startups →</Link>
            </div>
            </CardHeader>
            <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { name: "Sugarstrings.ai", city: "Bangalore", sector: "HealthTech", stage: "Growth" },
                { name: "InferQ", city: "Bangalore", sector: "Defence | Aerospace", stage: "MVP" },
                { name: "Kustodian", city: "Bangalore", sector: "FinTech", stage: "MVP" },
                { name: "AdIdem", city: "Chennai", sector: "LegalTech", stage: "MVP" },
                { name: "StackVoice", city: "Pune", sector: "Technology", stage: "MVP" },
                { name: "Lifespark Technologies", city: "Mumbai", sector: "HealthTech", stage: "Growth" },
                { name: "DTRI", city: "Mysuru", sector: "Technology", stage: "MVP" },
                { name: "Visron", city: "Jhalarapatan", sector: "AgriTech", stage: "MVP" },
                { name: "Prithu", city: "Gurugram", sector: "Agritech", stage: "Growth" },
                { name: "UnBubble", city: "Delhi", sector: "BioMaterials", stage: "Growth" },
                { name: "Prayogik", city: "Bhopal", sector: "Energy & Utilities", stage: "MVP" },
                { name: "Marman", city: "Gurgaon", sector: "Climate Finance", stage: "MVP" },
                { name: "TriNano Technologies", city: "Navi Mumbai", sector: "CleanTech", stage: "Growth" }
              ].map((startup, idx) => (
                <div key={idx} className="bg-neutral-900/40 border border-neutral-800/50 rounded-lg p-3 hover:bg-neutral-900/60 transition-colors">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-white text-sm truncate">{startup.name}</h3>
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-neutral-800/60 text-neutral-300">{startup.stage}</span>
                  </div>
                  <div className="mt-1 text-[11px] text-neutral-400 truncate">{startup.city} • {startup.sector}</div>
                          </div>
                    ))}
              </div>
            </CardContent>
          </Card>

        {/* Section dividers with orange glints */}
        <div className="flex items-center gap-2 mt-8">
          <Separator className="flex-1" />
          <div className="h-2 w-2 rounded-full" style={{ backgroundColor: EVENT.accent }} />
          <Separator className="flex-1" />
        </div>
      </div>
    </main>
  )
}
