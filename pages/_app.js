import '../styles/global.scss'
import { ThemeProvider } from 'next-themes'
import Head from 'next/head'
import { Plus_Jakarta_Sans, Outfit } from 'next/font/google'

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
})

function MyApp({ Component, pageProps }) {
  return (
    <ThemeProvider defaultTheme="system">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <meta
          name="description"
          content="Andriy Koval - Full Stack Web Developer"
        />
        <meta name="color-scheme" content="dark light" />
        <meta name="og:title" content="Andriy Koval - Full Stack Web Developer" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <div className={`${plusJakartaSans.variable} ${outfit.variable}`}>
        <Component {...pageProps} />
      </div>
    </ThemeProvider>
  )
}

export default MyApp