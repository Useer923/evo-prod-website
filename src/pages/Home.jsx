import Hero from '../components/sections/Hero/Hero'
import Gallery from '../components/sections/Gallery/Gallery'
import About from '../components/sections/About/About'
import Contact from '../components/sections/Contact/Contact'

function Home() {
  return (
    <main>
      <Hero />
      <Gallery />
      <About />
      <Contact />
    </main>
  )
}

export default Home