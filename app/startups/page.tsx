"use client"

import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const STARTUPS = [
  {
    name: 'Sugarstrings.ai', founded: '2023', city: 'Bangalore',
    founders: ['Dr. Rajasekahra Reddy', 'Tony Jose', 'Dhaneesh Jameson'],
    description: 'Precision Genomics, focusing on preventive diagnostics and monogenic disease risk analysis',
    sector: 'HealthTech', stage: 'Growth',
    website: 'https://sugarstrings.ai/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgHD10P3E0YH1-L5iC9WczBCQ4rwy60QboOw&s',
    founderLinkedIns: ['https://www.linkedin.com/in/rajasekhara-reddy-ravuri-82988b1b/?originalSubdomain=in', '', '']
  },
  {
    name: 'InferQ', founded: '2022', city: 'Bangalore',
    founders: ['N Krishnamurthy', 'Neeta Trivedi'],
    description: 'Building certifiable autonomous navigation systems for UAVs',
    sector: 'Defence | Aerospace', stage: 'MVP',
    website: 'https://inferq.com/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnk78mnxpyyVYrsJyHRyRQC55B88lQvApC6A&s',
    founderLinkedIns: ['', 'https://www.linkedin.com/in/neeta-trivedi-phd-a062b7/']
  },
  {
    name: 'Kustodian', founded: '2023', city: 'Bangalore',
    founders: ['Kunal Kabra', 'Harsh Jain'],
    description: 'AI for managing complex financial settlements and family finances',
    sector: 'FinTech', stage: 'MVP',
    website: 'https://www.kustodian.life/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuDtAlh6r6Ss_2ZWr5mYpIJjRVbKo5E9vLQQ&s',
    founderLinkedIns: ['https://www.linkedin.com/in/kunal-kabra-5039bb54/?originalSubdomain=in', '']
  },
  {
    name: 'AdIdem', founded: '2024', city: 'Chennai',
    founders: ['Adarsh Sosale', 'Rohan K Geroge'],
    description: 'Legal technology focused on dispute management and analysis',
    sector: 'LegalTech', stage: 'MVP',
    website: 'https://www.adidem.ai/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6dMeVCyB_hiC8GgGDMyyUcVZMnoUQPuN4gw&s',
    founderLinkedIns: ['https://www.linkedin.com/in/adarsh-sosale/?originalSubdomain=in', '']
  },
  {
    name: 'StackVoice', founded: '2025', city: 'Pune',
    founders: ['Aashraya Sachdeva', 'Sumeet Hanagel'],
    description: 'Real-time voice infrastructure connecting telephony and AI',
    sector: 'Technology', stage: 'MVP',
    website: 'https://stackvoice.io/',
    logo: 'https://media.licdn.com/dms/image/v2/D4D0BAQEiJ6qT3cUdCg/company-logo_200_200/company-logo_200_200/0/1706175682057/sampleset_logo?e=1757548800&v=beta&t=e_CLRI6vvxvmuJT9Af833UPCpmKGbbT39qPL3HZUPGA',
    founderLinkedIns: ['', 'https://www.linkedin.com/in/sumeethanagal/']
  },
  {
    name: 'Lifespark Technologies', founded: '2018', city: 'Mumbai',
    founders: ['Amey Desai'],
    description: "AI-powered wearable for Parkinson's gait therapy at home",
    sector: 'HealthTech', stage: 'Growth',
    website: 'https://www.lifesparktech.com/',
    logo: 'https://static.wixstatic.com/media/358e44_243c1743bc3747978a8461b707f98673~mv2.png/v1/fit/w_2500,h_1330,al_c/358e44_243c1743bc3747978a8461b707f98673~mv2.png',
    founderLinkedIns: ['https://www.linkedin.com/in/amey-desai/']
  },
  {
    name: 'DTRI', founded: '2022', city: 'Mysuru',
    founders: ['Kiran Marathe'],
    description: 'AI-based secure wireless communication hardware',
    sector: 'Technology', stage: 'MVP',
    website: 'https://www.dtri.in/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4hen_WX50sSuErH2CK_9XXdNmEiXaFPjXgA&s',
    founderLinkedIns: ['https://www.linkedin.com/in/kirancmarathe/']
  },
  {
    name: 'Visron', founded: '2021', city: 'Jhalarapatan',
    founders: ['Hitesh Borana', 'Vinay Yadav'],
    description: 'Hydrogen-powered drones for sustainable precision agriculture',
    sector: 'AgriTech', stage: 'MVP',
    website: 'https://www.visronprivatelimited.com/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcBQoUW8yHeE4OXqnASaBCdlVeA63IH4soVQ&s',
    founderLinkedIns: ['', 'https://www.linkedin.com/in/vinay-yadav998/']
  },
  {
    name: 'Prithu', founded: '2022', city: 'Gurugram',
    founders: ['Prabal Tomar', 'Sunny Vaish'],
    description: 'Carbon platform empowering farmers via regenerative agriculture',
    sector: 'Agritech', stage: 'Growth',
    website: 'https://prithu.earth/',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3EZ5FbPUjaV9L2obJoZ2jh3NMlZSl4RaPFQ&s',
    founderLinkedIns: ['', 'https://www.linkedin.com/in/sunnyvaish/?originalSubdomain=in']
  },
  {
    name: 'UnBubble', founded: '2022', city: 'Delhi',
    founders: ['Akash S'],
    description: 'Plant-based biodegradable packaging replacing plastic',
    sector: 'BioMaterials', stage: 'Growth',
    website: 'https://unbubble.co/',
    logo: 'https://img1.wsimg.com/isteam/ip/5aad78bd-9cdd-491e-b7e9-2c31b4040a41/blob-319a837.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:400,cg=true',
    founderLinkedIns: ['https://www.linkedin.com/in/akash-s-8b1488119/']
  },
  {
    name: 'Prayogik', founded: '2016', city: 'Bhopal',
    founders: ['Vijay Mamtani'],
    description: 'Thermoelectric power systems for remote industrial use',
    sector: 'Energy & Utilities', stage: 'MVP',
    website: 'https://prayogik.in/',
    logo: 'https://s3.ap-south-1.amazonaws.com/assets.ynos.in/startup-logos/YNOS387195.jpg',
    founderLinkedIns: ['https://www.linkedin.com/in/vijay-mamtani-44b636150/']
  },
  {
    name: 'Marman', founded: '2023', city: 'Gurgaon',
    founders: ['Deepak Gupta', 'Anurag Sood'],
    description: 'Climate finance platform facilitating cleantech adoption in underserved communities',
    sector: 'Climate Finance', stage: 'MVP',
    website: 'https://marmangsv.com/',
    logo: 'https://marmangsv.com/_assets/media/3e7cd611a80a1c9bf5393f35f0c62e0c.png',
    founderLinkedIns: ['https://www.linkedin.com/in/deepak-gupta-3926a29/', '']
  },
  {
    name: 'TriNano Technologies', founded: '2020', city: 'Navi Mumbai',
    founders: ['Tanujjal Bora', 'Harsh Sethi'],
    description: 'Nano-coating innovation improving solar panel efficiency and durability',
    sector: 'CleanTech', stage: 'Growth',
    website: 'https://tri-nano.co/',
    logo: 'https://tri-nano.co/wp-content/uploads/2023/07/cropped-New-Tri-nano-logo-ith-trade-mark.png',
    founderLinkedIns: ['', 'https://www.linkedin.com/in/harsh-sethi-7ab77110/']
  },
]

export default function StartupsPage() {
  return (
    <main className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-10 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="uppercase tracking-wide bg-gradient-to-b from-zinc-100 via-zinc-300 to-zinc-500 bg-clip-text text-transparent text-3xl md:text-4xl" style={{ fontFamily: 'var(--font-heading)' }}>Startups Pitching Today</h1>
          <Link href="https://drive.google.com/uc?export=download&id=1FtMJqt-_XvKOFnKCosSH4RJzMI9bs8Wi" target="_blank" rel="noopener noreferrer" className="text-sm text-neutral-300 hover:text-white underline underline-offset-4">Download Lookbook</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STARTUPS.map((s, idx) => (
            <Card key={idx} className="border border-neutral-800/70 rounded-2xl" style={{ background: 'linear-gradient(180deg, rgba(20,20,20,0.92) 0%, rgba(10,10,10,0.92) 100%)', boxShadow: '0 0 36px rgba(255,114,61,0.30)' }}>
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md border border-neutral-800/60 bg-neutral-900">
                    <Image src={s.logo} alt={`${s.name} logo`} fill className="object-contain p-1" />
                  </div>
                  <div>
                    <CardTitle className="text-white text-lg">{s.name}</CardTitle>
                    <div className="text-xs text-neutral-400">{s.city} • Founded {s.founded} • {s.sector} • {s.stage}</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-neutral-300">{s.description}</p>
                <div className="text-xs text-neutral-400">
                  <div>
                    <span className="text-neutral-500">Founders:</span>{' '}
                    {s.founders.map((f, i) => {
                      const href = s.founderLinkedIns?.[i]
                      return (
                        <span key={i}>
                          {href ? (
                            <Link href={href} className="text-neutral-300 hover:text-white underline underline-offset-4">{f}</Link>
                          ) : (
                            <span className="text-neutral-300">{f}</span>
                          )}
                          {i < s.founders.length - 1 ? ', ' : ''}
                        </span>
                      )
                    })}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <Link href={s.website} className="text-blue-400 hover:underline">Website</Link>
                  <span />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
} 