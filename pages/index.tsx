import type { NextPage } from 'next'
import Head from 'next/head'
import styles from '../styles/Home.module.css'

const Home: NextPage = () => {
  return (
    <div className={styles.container}>
      <Head>
        <title>Deployment Configured App</title>
        <meta name="description" content="Next.js app configured for Vercel and static export deployments" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Welcome to Deployment Configured App
        </h1>

        <p className={styles.description}>
          This application is configured for both Vercel and static export deployments.
        </p>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h2>Vercel Deployment</h2>
            <p>Configured for preview and production deployments with protected branches.</p>
          </div>

          <div className={styles.card}>
            <h2>Static Export</h2>
            <p>Can be exported to static files for hosting on any static file server.</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Home