import Head from 'next/head'
import Layout from '../components/layout'
import Header from '../components/header'
import StoryCard from '../components/storyCard/storyCard';
import Link from 'next/link'
import Skill from '../components/skill'

// Icons
import SchoolIcon from '@mui/icons-material/School';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import CodeIcon from '@mui/icons-material/Code';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh'; // vfx
import GavelIcon from '@mui/icons-material/Gavel'; // law
import TheatersIcon from '@mui/icons-material/Theaters'; // film
import CompareIcon from '@mui/icons-material/Compare'; // post

export default function About() {
  return (
    <Layout about>
      <Head>
        <title>About - Andriy Koval</title>
        <meta
          name="description"
          content="About Andriy Koval — senior full stack web developer, technical toolbox, and career path from law and VFX to web engineering."
        />
      </Head>
      <Header></Header>

      <div className='bio'>
        <h1>About me</h1>
        <p>
          Creative full stack web developer with 10+ years of experience who cares about readability, speed, and the open web. Expert in designing, developing, and testing web-based applications incorporating a variety of technologies. I bring a strong product sense and a sharp eye for detail to every project because I come from a variety of creative positions in my background.
        </p>
        <p>
          When I step away from my IDE, you&rsquo;ll usually find me out exploring with my camera, unwinding with a great TV series, or spending quality time with friends and family.
        </p>
      </div>

      <div className="skills">
        <h2>My toolbox</h2>
        <div className="container">
          <Skill name="HTML5" icon="devicon-html5-plain" />
          <Skill name="CSS3" icon="devicon-css3-plain" />
          <Skill name="Sass" icon="devicon-sass-original" />
          <Skill name="JavaScript" icon="devicon-javascript-plain" />
          <Skill name="TypeScript" icon="devicon-typescript-plain" />
          <Skill name="React" icon="devicon-react-original" />
          <Skill name="Next.js" icon="devicon-nextjs-original" />
          <Skill name="Node.js" icon="devicon-nodejs-plain" />
          <Skill name="Express" icon="devicon-express-original" />
          <Skill name="Java" icon="devicon-java-plain" />
          <Skill name="PHP" icon="devicon-php-plain" />
          <Skill name="PostgreSQL" icon="devicon-postgresql-plain" />
          <Skill name="WordPress" icon="devicon-wordpress-plain" />
          <Skill name="Webpack" icon="devicon-webpack-plain" />
          <Skill name="Git" icon="devicon-git-plain" />
          <Skill name="Docker" icon="devicon-docker-plain" />
          <Skill name="Nginx" icon="devicon-nginx-original" />
          <Skill name="DigitalOcean" icon="devicon-digitalocean-plain" />
        </div>
      </div>

      <div className='path'>
        <h2>My path</h2>

        <StoryCard
          icon={<CodeIcon />}
          title="Definity"
          description="Senior Full Stack Web Developer"
        />

        <StoryCard
          icon={<CodeIcon />}
          title="Uberflip"
          description="Front-end Web Developer"
        />

        <StoryCard
          icon={<CodeIcon />}
          title="Freelance"
          description="Full Stack Web Developer"
        />

        <StoryCard
          icon={<CodeIcon />}
          title="Pixelcarve"
          description="Front-end Web Developer"
        />

        <StoryCard
          icon={<AutoFixHighIcon />}
          title="Rocket Science VFX"
          description="Digital Compositor and TD"
        />

        <StoryCard
          icon={<CodeIcon />}
          title="Vivam"
          description="Web Developer and Designer"
        />

        <StoryCard
          icon={<CompareIcon />}
          title="Humber College"
          description="Post Graduate Certificate program, Post Production"
        />

        <StoryCard
          icon={<TheatersIcon />}
          title="Centennial College"
          description="Post Graduate Certificate program, Advanced TV & Film"
        />

        <StoryCard
          icon={<GavelIcon />}
          title="Ivan Franko Lviv National University"
          description="Master's Degree in Law"
        />

        <StoryCard
          icon={<SchoolIcon />}
          title="School"
          description="Finished school without Google and AI 😎"
        />

        <StoryCard
          icon={<ChildCareIcon />}
          title="Born"
          description="A long time ago in a galaxy far, far away..."
        />
      </div>

      <div className='aboutCta'>
        <p>
          Want to see what I&rsquo;ve built? Check out my{' '}
          <Link className='blue-underline' href="/projects">
            latest projects
          </Link>{' '}
          or{' '}
          <Link className='blue-underline' href="/contact">
            get in touch
          </Link>
          .
        </p>
      </div>

      <style jsx>{`
          .skills .container {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
          }
          .aboutCta {
            text-align: center;
            padding: 0 0 60px 0;
          }
          .aboutCta p {
            font-size: 1.125rem;
          }
        `}

      </style>
    </Layout>


  )
}