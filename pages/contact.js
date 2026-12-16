import Head from 'next/head'
import Layout from '../components/layout'
import Header from '../components/header'
import React, { useState } from "react";

export default function Contact() {
  const [emailRevealed, setEmailRevealed] = useState(false);

  return (
    <Layout contact>
      <Head>
        <title>Contact - Andriy Koval</title>
        <meta
          name="description"
          content="Get in touch with Andriy Koval via LinkedIn, GitHub, or email."
        />
      </Head>
      <Header></Header>
      <div className='contactme'>
        <h1>Get in touch</h1>
        <p>
          The fastest way to contact me is via{' '}
          <a
            className='blue-underline'
            href="https://www.linkedin.com/in/kovalandriy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          ,{' '}
          <a
            className='blue-underline'
            href="https://github.com/andriykovalca"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          , or by sending an email to{' '}
          {emailRevealed ? (
            <a className='blue-underline' href="mailto:akovaldev@gmail.com">
              akovaldev@gmail.com
            </a>
          ) : (
            <button
              className='emailButton blue-underline'
              type="button"
              onClick={() => setEmailRevealed(true)}
            >
              ***********@gmail.com
            </button>
          )}
        </p>
      </div>
    </Layout>
  )
}