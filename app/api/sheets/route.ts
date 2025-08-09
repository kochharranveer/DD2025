import { NextRequest, NextResponse } from 'next/server'
import { google } from 'googleapis'

// Resolve env vars (accept both singular and plural names)
const SHEET_ID = process.env.GOOGLE_SHEET_ID || process.env.GOOGLE_SHEETS_ID
const CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL || process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL
const RAW_PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY || ''
const PRIVATE_KEY = RAW_PRIVATE_KEY.replace(/\\n/g, '\n').replace(/\r/g, '')
const KEY_FILE = process.env.GOOGLE_APPLICATION_CREDENTIALS

// Google Sheets configuration
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets.readonly']
const RANGE = 'Sheet1!A:F' // Name, Company, Email, Checked In

if (!SHEET_ID) {
  // eslint-disable-next-line no-console
  console.warn('GOOGLE_SHEET_ID/GOOGLE_SHEETS_ID is not set. The /api/sheets GET endpoint will return an empty list.')
}

// Initialize Google Sheets API client (prefer keyFile)
const auth = KEY_FILE
  ? new google.auth.GoogleAuth({ keyFile: KEY_FILE, scopes: SCOPES })
  : new google.auth.GoogleAuth({
      credentials: {
        client_email: CLIENT_EMAIL,
        private_key: PRIVATE_KEY,
      },
      scopes: SCOPES,
    })

const sheets = google.sheets({ version: 'v4', auth })

export async function GET() {
  try {
    if (!SHEET_ID) {
      return NextResponse.json({ attendees: [] })
    }

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SHEET_ID,
      range: RANGE,
    })

    const rows = response.data.values || []
    const attendees = rows
      .slice(1) // Skip header row
      .map((row, index) => ({
        id: index + 1,
        name: row?.[0] || '',
        company: row?.[1] || '',
        designation: row?.[2] || '',
        linkedinUrl: row?.[3] || '',
        email: row?.[4] || '',
        checkedIn: (row?.[5] || '').toString().toLowerCase() === 'true',
      }))
      .filter(attendee => 
        // Only include attendees with at least a name or email
        attendee.name.trim() !== '' || attendee.email.trim() !== ''
      )

    return NextResponse.json({ attendees })
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Error reading from Google Sheets:', error)
    return NextResponse.json(
      { error: 'Failed to read from Google Sheets' },
      { status: 500 }
    )
  }
}

export async function POST(_request: NextRequest) {
  // Disallow updates from the website. Check-ins must be done in the Google Sheet.
  return NextResponse.json({ error: 'Check-in via website is disabled. Please update the Google Sheet.' }, { status: 405 })
} 