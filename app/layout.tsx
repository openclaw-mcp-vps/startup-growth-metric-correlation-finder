import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Metric Correlator — Find Hidden Growth Patterns',
  description: 'Connect your analytics tools and discover unexpected correlations between startup metrics to unlock optimization opportunities.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b055ba55-3e29-4cae-8fb4-e786b7e02320"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
