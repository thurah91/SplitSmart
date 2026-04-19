import Providers from './providers'
import './globals.css'

export const metadata = {
  title: 'SplitSmart',
  description: 'Split expenses with friends',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}