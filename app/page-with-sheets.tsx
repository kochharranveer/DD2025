'use client'

import * as React from 'react'
import { useEffect, useMemo, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { ScrollArea } from '@/components/ui/scroll-area'
import { CheckCircle, Clock, Loader2, Users, ExternalLink, RefreshCw } from 'lucide-react'
import { Inter } from 'next/font/google'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import styles from './page-with-sheets.module.css'

const inter = Inter({ subsets: ['latin'] })

// --- Configurable Event Details (edit as needed) ---
const EVENT_DETAILS = {
  title: 'Conquest Demo Day 2025',
  dateDisplay: 'August 30, 2025',
  locationDisplay: 'Bengaluru, India',
  accent: '#ff723d',
}
// ---------------------------------------------------

// Raw schedule from the prompt (12-hour strings for human readability)
const RAW_SCHEDULE = [
  { start: '09:00 AM', end: '09:15 AM', title: 'Opening Remarks', speakers: 'Atharv Shukla' },
  { start: '09:15 AM', end: '10:00 AM', title: 'Keynote: The Future of Startups', speakers: 'Riya Mehta' },
  { start: '10:00 AM', end: '10:45 AM', title: 'Startup Pitch Session 1', speakers: 'Batch A' },
  { start: '10:45 AM', end: '11:00 AM', title: 'Coffee Break', speakers: '—' },
  { start: '11:00 AM', end: '11:45 AM', title: 'Startup Pitch Session 2', speakers: 'Batch B' },
  { start: '11:45 AM', end: '12:30 PM', title: 'Panel Discussion: Scaling in India', speakers: 'Panel of 4 Investors' },
  { start: '12:30 PM', end: '01:30 PM', title: 'Networking Lunch', speakers: '—' },
  { start: '01:30 PM', end: '02:15 PM', title: 'Workshop: Fundraising 101', speakers: 'Karan Patel' },
  { start: '02:15 PM', end: '03:00 PM', title: 'Startup Pitch Session 3', speakers: 'Batch C' },
  { start: '03:00 PM', end: '03:15 PM', title: 'Break', speakers: '—' },
  { start: '03:15 PM', end: '04:00 PM', title: 'Fireside Chat', speakers: 'CEO of Unicorn X' },
  { start: '04:00 PM', end: '04:30 PM', title: 'Closing & Winner Announcement', speakers: 'Organising Team' },
]

// Helper: parse "hh:mm AM/PM" to Date for TODAY in local time
function toTodayDate(time12h: string): Date {
  const now = new Date()
  const [time, meridiem] = time12h.split(' ')
  const [hh, mm] = time.split(':')
  let hour = parseInt(hh, 10)
  const minute = parseInt(mm, 10)

  if (meridiem?.toUpperCase() === 'PM' && hour !== 12) hour += 12
  if (meridiem?.toUpperCase() === 'AM' && hour === 12) hour = 0

  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour, minute, 0, 0)
  return d
}

type Session = {
  startLabel: string
  endLabel: string
  start: Date
  end: Date
  title: string
  speakers: string
}

function prepareSchedule(raw: typeof RAW_SCHEDULE): Session[] {
  return raw.map(item => ({
    startLabel: item.start,
    endLabel: item.end,
    start: toTodayDate(item.start),
    end: toTodayDate(item.end),
    title: item.title,
    speakers: item.speakers,
  }))
}

function getCurrentAndNextSession(schedule: Session[], now: Date) {
  const current = schedule.find((s) => now >= s.start && now < s.end)
  const next = schedule.find((s) => s.start > now)
  return { current, next }
}

function minutesUntil(date: Date, now: Date) {
  const diff = date.getTime() - now.getTime()
  return Math.max(0, Math.ceil(diff / 60000))
}

type Attendee = {
  id: number
  name: string
  company: string
  designation: string
  linkedinUrl: string
  email: string
  checkedIn: boolean
}

export default function Page() {
  const [now, setNow] = useState<Date>(new Date())
  const schedule = useMemo(() => prepareSchedule(RAW_SCHEDULE), [])
  const { current, next } = useMemo(() => getCurrentAndNextSession(schedule, now), [schedule, now])

  // Live clock tick
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  // Banner message logic
  const [bannerVisible, setBannerVisible] = useState(true)
  const bannerMessage = useMemo(() => {
    if (current) {
      return `Your speaker is live now: ${current.title}`
    }
    if (next) {
      const mins = minutesUntil(next.start, now)
      return `${mins} minute${mins === 1 ? '' : 's'} until next session: ${next.title}`
    }
    return ''
  }, [current, next, now])

  // Hide banner if no message
  useEffect(() => {
    setBannerVisible(!!bannerMessage)
  }, [bannerMessage])

  // Google Sheets integration
  const [attendees, setAttendees] = useState<Attendee[]>([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState<string | null>(null)

  // Fetch attendees from Google Sheets
  const fetchAttendees = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/sheets')
      const data = await response.json()
      if (data.attendees) {
        setAttendees(data.attendees)
      }
    } catch (error) {
      console.error('Error fetching attendees:', error)
    } finally {
      setLoading(false)
    }
  }

  // Update attendee check-in status
  const updateAttendeeStatus = async (attendee: Attendee, checkedIn: boolean) => {
    try {
      setUpdating(attendee.name)
      const response = await fetch('/api/sheets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: attendee.name,
          email: attendee.email,
          checkedIn,
        }),
      })

      if (response.ok) {
        setAttendees(prev => 
          prev.map(a => 
            a.id === attendee.id 
              ? { ...a, checkedIn } 
              : a
          )
        )
      } else {
        console.error('Failed to update attendee status')
      }
    } catch (error) {
      console.error('Error updating attendee:', error)
    } finally {
      setUpdating(null)
    }
  }

  // Initial fetch
  useEffect(() => {
    fetchAttendees()
  }, [])

  const checkedInAttendees = attendees.filter(a => a.checkedIn)
  const awaitingAttendees = attendees.filter(a => !a.checkedIn)

  return (
    <main className={cn('min-h-screen w-full', inter.className)}>
      <div className={styles.page}>
        {/* Header */}
                  <header className={styles.header}>
          <h1
            className={styles.title}
            style={{ color: EVENT_DETAILS.accent }}
          >
            {EVENT_DETAILS.title}
          </h1>
          <p className={styles.subtitle}>
            <span className={styles.fontMediumSpan}>{EVENT_DETAILS.dateDisplay}</span>
            <span className={styles.separator} aria-hidden="true">
              {'•'}
            </span>
            <span className={styles.fontMediumSpan}>{EVENT_DETAILS.locationDisplay}</span>
          </p>
        </header>

        {/* Real-time Alert Banner */}
        <div
          aria-live="polite"
          className={cn(
            'transition-all duration-300 ease-out',
            bannerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          )}
        >
          {bannerVisible && (
            <div className={styles.bannerWrapper}>
              <div
                className={styles.banner}
                style={{ backgroundColor: 'rgba(255,114,61,0.09)', color: EVENT_DETAILS.accent }}
              >
                {bannerMessage}
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <section className={styles.section}>
          {/* Live Tracking */}
          <div className={styles.twoColGrid}>
            <Card
              className={styles.card}
              style={{ backgroundColor: '#0a0a0a', boxShadow: '0 0 0 1px rgba(255,114,61,0.25)' }}
            >
              <CardHeader className={styles.cardHeader}>
                <CardTitle
                  className={styles.cardTitle}
                  style={{ letterSpacing: '-0.01em' }}
                >
                  <span className={styles.iconSpan} aria-hidden="true">
                    <CheckCircle className={styles.iconSmall} style={{ color: EVENT_DETAILS.accent }} />
                  </span>
                  Current Session
                </CardTitle>
              </CardHeader>
              <CardContent className={styles.cardContent}>
                {current ? (
                  <>
                    <div
                      className={styles.sessionBox}
                      style={{
                        borderColor: EVENT_DETAILS.accent,
                        background:
                          'linear-gradient(180deg, rgba(255,114,61,0.09) 0%, rgba(255,114,61,0.04) 100%)',
                      }}
                    >
                      <div className={styles.sessionTitle}>
                        {current.title}
                      </div>
                      <div className={styles.sessionSpeakers}>{current.speakers}</div>
                      <div className={styles.sessionTime}>
                        <Clock className={styles.iconSmall} aria-hidden="true" />
                        {current.startLabel} - {current.endLabel}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className={styles.emptyState}>
                    No active session
                  </div>
                )}
              </CardContent>
            </Card>

            <Card
              className={styles.card}
              style={{ backgroundColor: '#0a0a0a', boxShadow: '0 0 0 1px rgba(255,114,61,0.25)' }}
            >
              <CardHeader className={styles.cardHeader}>
                <CardTitle
                  className={styles.cardTitle}
                  style={{ letterSpacing: '-0.01em' }}
                >
                  <span className={styles.iconSpan} aria-hidden="true">
                    <Clock className={styles.iconSmall} style={{ color: EVENT_DETAILS.accent }} />
                  </span>
                  Next Session
                </CardTitle>
              </CardHeader>
              <CardContent className={styles.cardContent}>
                {next ? (
                  <>
                    <div
                      className={styles.sessionBox}
                      style={{
                        borderColor: 'rgba(255,114,61,0.3)',
                        background: 'rgba(255,114,61,0.04)',
                      }}
                    >
                      <div className={styles.sessionTitle}>
                        {next.title}
                      </div>
                      <div className={styles.sessionSpeakers}>{next.speakers}</div>
                      <div className={styles.sessionTime}>
                        <Clock className={styles.iconSmall} aria-hidden="true" />
                        {next.startLabel} - {next.endLabel}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className={styles.emptyState}>
                    No upcoming sessions
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Attendee Management */}
          <div className={styles.liveGrid}>
            {/* Awaiting Check-in */}
            <Card
              className={styles.card}
              style={{ backgroundColor: '#0a0a0a', boxShadow: '0 0 0 1px rgba(255,114,61,0.25)' }}
            >
              <CardHeader className={styles.cardHeader}>
                <div className={styles.headerRow}>
                  <CardTitle
                    className={styles.cardTitle}
                    style={{ letterSpacing: '-0.01em' }}
                  >
                    <Users className={styles.iconSmall} style={{ color: EVENT_DETAILS.accent }} />
                    Awaiting Check-in
                    <Badge variant="secondary" className={styles.badgeSecondary}>
                      {awaitingAttendees.length}
                    </Badge>
                  </CardTitle>
                  <button
                    onClick={fetchAttendees}
                    disabled={loading}
                    className={styles.refreshBtn}
                  >
                    <RefreshCw className={`size-4 text-neutral-400 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className={styles.centerSpinner}>
                    <Loader2 className={styles.spinnerMedium} />
                  </div>
                ) : (
                  <ScrollArea className={styles.scroll}>
                    <div className={styles.list}>
                      {awaitingAttendees.map((attendee) => (
                        <div
                          key={attendee.id}
                          className={styles.listItem}
                        >
                          <div>
                            <div className={styles.personName}>{attendee.name}</div>
                            <div className={styles.personEmail}>{attendee.email}</div>
                          </div>
                          <button
                            onClick={() => updateAttendeeStatus(attendee, true)}
                            disabled={updating === attendee.name}
                            className={`${styles.actionBtn} ${styles.actionBtnGreen}`}
                          >
                            {updating === attendee.name ? (
                              <Loader2 className={styles.spinnerSmall} />
                            ) : (
                              'Check In'
                            )}
                          </button>
                        </div>
                      ))}
                      {awaitingAttendees.length === 0 && (
                        <div className={styles.emptyStateText}>
                          All attendees checked in!
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                )}
              </CardContent>
            </Card>

            {/* Checked In */}
            <Card
              className={styles.card}
              style={{ backgroundColor: '#0a0a0a', boxShadow: '0 0 0 1px rgba(255,114,61,0.25)' }}
            >
              <CardHeader className={styles.cardHeader}>
                <CardTitle
                  className={styles.cardTitle}
                  style={{ letterSpacing: '-0.01em' }}
                >
                  <CheckCircle className={styles.iconSmall} style={{ color: EVENT_DETAILS.accent }} />
                  Checked In
                  <Badge variant="secondary" className={styles.badgeSecondary}>
                    {checkedInAttendees.length}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className={styles.scroll}>
                  <div className={styles.list}>
                    {checkedInAttendees.map((attendee) => (
                      <div
                        key={attendee.id}
                        className={styles.listItem}
                      >
                        <div>
                          <div className={styles.personName}>{attendee.name}</div>
                          <div className={styles.personEmail}>{attendee.email}</div>
                        </div>
                        <button
                          onClick={() => updateAttendeeStatus(attendee, false)}
                          disabled={updating === attendee.name}
                          className={`${styles.actionBtn} ${styles.actionBtnRed}`}
                        >
                          {updating === attendee.name ? (
                            <Loader2 className={styles.spinnerSmall} />
                          ) : (
                            'Undo'
                          )}
                        </button>
                      </div>
                    ))}
                    {checkedInAttendees.length === 0 && (
                      <div className={styles.emptyStateText}>
                        No attendees checked in yet
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Schedule Table */}
          <Card
            className={styles.card}
            style={{ backgroundColor: '#0a0a0a', boxShadow: '0 0 0 1px rgba(255,114,61,0.25)' }}
          >
            <CardHeader>
              <CardTitle className={styles.cardTitleText}>Full Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableCaption>Event schedule for {EVENT_DETAILS.dateDisplay}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead className={styles.tableHead}>Time</TableHead>
                    <TableHead className={styles.tableHead}>Session</TableHead>
                    <TableHead className={styles.tableHead}>Speakers</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {schedule.map((session, index) => (
                    <TableRow
                      key={index}
                      className={cn(
                        'border-neutral-800',
                        current?.title === session.title && 'bg-neutral-900'
                      )}
                    >
                      <TableCell className={styles.tableCellMono}>
                        {session.startLabel} - {session.endLabel}
                      </TableCell>
                      <TableCell className={styles.tableCellTitle}>{session.title}</TableCell>
                      <TableCell className={styles.tableHead}>{session.speakers}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  )
} 