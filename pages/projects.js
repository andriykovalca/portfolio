import Head from 'next/head'
import Layout from '../components/layout'
import Header from '../components/header'
import Project from '../components/project/project'
import projects from '../data/projects'

export default function Projects() {
  return (
    <Layout projects>
      <Head>
        <title>Projects - Andriy Koval</title>
        <meta
          name="description"
          content="Selected web development projects by Andriy Koval across AEM, React, TypeScript, Node.js, and WordPress."
        />
      </Head>
      <Header />
      <h1>Latest projects</h1>

      <div className="projects">
        {projects.map((project) => (
          <Project key={project.title} {...project} />
        ))}
      </div>

      <style jsx>{`

        .projects {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          margin-top: 3rem;
        }
             
        `}</style>
    </Layout>


  )
}