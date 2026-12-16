import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/header'
import Layout from '../components/layout'

export default function Home() {

  return (
    <Layout home>
      <Head>
        <title>Andriy Koval - Front End Developer</title>
      </Head>
      <Header></Header>

      <div className='intro'>
        <h1>Hello</h1>

        <p>
          Hi, I&rsquo;m Andriy Koval—a full stack web developer with 10+ years of experience architecting high-performing, user-centric websites and web applications. Throughout my career, I&rsquo;ve built a reputation for bridging the gap between thoughtful design and clean, scalable code, consistently delivering complex digital products on schedule and within budget.
        </p>
        <p>
          To me, every technical challenge is an opportunity to engineer a smarter, more creative solution. Whether I&rsquo;m optimizing performance, ensuring cross-browser accessibility, or building responsive interfaces from the ground up, I approach development with genuine curiosity and precision. Because the front-end landscape moves fast, I make continuous learning a daily habit, constantly exploring modern frameworks and best practices to ensure the products I build are both future-proof and intuitive for end users.
        </p>
        <p>
          When I step away from my IDE, you&rsquo;ll usually find me out exploring with my camera, unwinding with a great TV series, or spending quality time with friends and family.
        </p>
        <Link className='blue-underline' href="/about">
          Continue reading...
        </Link>

      </div>

    </Layout>

  )
}