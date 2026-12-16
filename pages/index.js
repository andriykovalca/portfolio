import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/header'
import Layout from '../components/layout'
import Skill from '../components/skill'
import Project from '../components/project/project'
import projects from '../data/projects'

const coreStack = [
  { name: 'TypeScript', icon: 'devicon-typescript-plain' },
  { name: 'React', icon: 'devicon-react-original' },
  { name: 'Next.js', icon: 'devicon-nextjs-original' },
  { name: 'Node.js', icon: 'devicon-nodejs-plain' },
  { name: 'Java', icon: 'devicon-java-plain' },
  { name: 'PostgreSQL', icon: 'devicon-postgresql-plain' },
  { name: 'Sass', icon: 'devicon-sass-original' },
  { name: 'Docker', icon: 'devicon-docker-plain' },
]

const focusAreas = [
  {
    title: 'Frontend Architecture',
    description:
      'Accessible, responsive interfaces built with React, Next.js, TypeScript, and modern CSS/Sass.',
  },
  {
    title: 'Enterprise & CMS Platforms',
    description:
      'Modular component systems and scalable web experiences in AEM, WordPress, and headless setups.',
  },
  {
    title: 'Performance & Craft',
    description:
      'Clean, maintainable code paired with a sharp eye for visual detail shaped by a creative and VFX background.',
  },
]

export default function Home() {
  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <Layout home>
      <Head>
        <title>Andriy Koval - Full Stack Web Developer</title>
        <meta
          name="description"
          content="Andriy Koval is a senior full stack web developer with 10+ years of experience building fast, accessible, and scalable web applications."
        />
      </Head>
      <Header />

      <section className="intro">
        <h1>Hi, I&rsquo;m Andriy Koval.</h1>
        <p>
          Senior full stack web developer with 10+ years of experience building fast, accessible, and scalable web applications&mdash;from enterprise insurance platforms to custom marketing sites.
        </p>
        <div className="heroActions">
          <Link className="blue-underline" href="/projects">
            View Projects
          </Link>
          <Link className="blue-underline" href="/contact">
            Get in Touch
          </Link>
        </div>
      </section>

      <section className="homeSection">
        <h2>What I focus on</h2>
        <div className="focusGrid">
          {focusAreas.map(({ title, description }) => (
            <div key={title} className="focusCard">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="homeSection skills">
        <h2>Core stack</h2>
        <div className="stackContainer">
          {coreStack.map((skill) => (
            <Skill key={skill.name} name={skill.name} icon={skill.icon} />
          ))}
        </div>
        <div className="sectionCta">
          <Link className="blue-underline" href="/about">
            See full toolbox &amp; background &rarr;
          </Link>
        </div>
      </section>

      <section className="homeSection">
        <h2>Featured projects</h2>
        <div className="projects homeProjects">
          {featuredProjects.map((project) => (
            <Project key={project.title} {...project} />
          ))}
        </div>
        <div className="sectionCta">
          <Link className="blue-underline" href="/projects">
            View all projects &rarr;
          </Link>
        </div>
      </section>

      <section className="homeCta">
        <h2>Have a project or role in mind?</h2>
        <p>
          I&rsquo;m always open to discussing new opportunities and interesting web challenges.{' '}
          <Link className="blue-underline" href="/contact">
            Let&rsquo;s talk
          </Link>
          .
        </p>
      </section>
    </Layout>
  )
}