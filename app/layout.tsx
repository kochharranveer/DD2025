import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import { Inter } from 'next/font/google'
import localFont from 'next/font/local'

// Updated PDF links for Conquest Demo Day 2025
const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const geller = localFont({ src: '../public/fonts/Geller-Headline-Semi-Bold.otf', weight: '600', variable: '--font-heading' })

export const metadata: Metadata = {
  title: 'Conquest Demo Day 2025',
  description: 'Live event dashboard for Conquest Demo Day 2025',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body className={`${inter.variable} ${geller.variable} bg-black text-white antialiased`}>
        {children}
        <footer className="mt-12 border-t border-neutral-900/60">
          <div className="mx-auto max-w-6xl px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
            <div>
              <div className="uppercase tracking-wide text-neutral-300" style={{ fontFamily: 'var(--font-heading)' }}>Conquest Demo Day</div>
              <p className="mt-2 text-neutral-500">BITS Pilani’s flagship startup showcase.</p>
            </div>
            <div>
              <div className="uppercase tracking-wide text-neutral-300 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Event</div>
              <ul className="space-y-1 text-neutral-400">
                <li><a href="#schedule" className="hover:text-white">Schedule</a></li>
                <li><a href="/startups" className="hover:text-white">Startups</a></li>
                <li><a href="/checked" className="hover:text-white">Checked-in</a></li>
              </ul>
            </div>
            <div>
              <div className="uppercase tracking-wide text-neutral-300 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Resources</div>
              <ul className="space-y-1 text-neutral-400">
                <li><a href="https://drive.google.com/uc?export=download&id=1FtMJqt-_XvKOFnKCosSH4RJzMI9bs8Wi" target="_blank" rel="noopener noreferrer" className="hover:text-white">Download Lookbook</a></li>
                <li><a href="https://drive.google.com/uc?export=download&id=1i3jp2OsP6BiIKZ1e5XvTkZ17X_E1I8PN" target="_blank" rel="noopener noreferrer" className="hover:text-white">Download Itinerary</a></li>
              </ul>
            </div>
            <div>
              <div className="uppercase tracking-wide text-neutral-300 mb-2" style={{ fontFamily: 'var(--font-heading)' }}>Contact</div>
              <ul className="space-y-1 text-neutral-400">
                <li>Email: <a className="hover:text-white" href="mailto:contact@conquestbits.org">contact@conquestbits.org</a></li>
                <li>Twitter: <a className="hover:text-white" href="#">@conquestbits</a></li>
              </ul>
            </div>
          </div>
          <div className="py-4 text-center text-xs text-neutral-600">© {new Date().getFullYear()} Conquest. All rights reserved.</div>
        </footer>
      </body>
    </html>
  )
}
