import React, { useState, useEffect } from "react"

import { Navbar, Hero, Contact, Projects, About } from '../components'

import Head from "next/head"


export default function Home() {


  const [dark, setDark] = useState(true)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let theme = sessionStorage.getItem('theme')
    if (('theme' in sessionStorage) && theme === 'light') {
      document.documentElement.classList.remove('dark')
      setDark(false)
    }
    setLoaded(true)

  }, [])


  useEffect(() => {
    if (dark) {
      sessionStorage.setItem(`theme`, 'dark')
    }
    else {
      sessionStorage.setItem(`theme`, 'light')
    }
    if (sessionStorage.theme === 'dark' || (!('theme' in sessionStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

  }, [dark])




  const body = () => {
    return (
      <div >
        <Head>
          <title>Yair Notkovich | From idea to solution</title>
          <meta name="description" content="Independent developer. From a real problem, through the idea, to a tool that solves it." />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel='icon' href='/favicon.ico' />
        </Head>
        <Navbar theme={dark} setDark={setDark} />
        <Hero />
        <About />
        <Projects />
        <Contact />
      </div>
    )
  }
  if (!loaded)
    return (
      <></>
    )

  return (
    <div className="w-full overscroll-contain text-gray-600 bg-[#ecf0f3] dark:bg-gray-900 dark:text-gray-300">

      {body()}

    </div>
  )
}
