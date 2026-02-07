import Hero from "@/components/WorkPorto/Hero"
import About from "@/components/WorkPorto/About"
import Achievement from "@/components/WorkPorto/Achievement"
import Projects from "@/components/WorkPorto/Projects"
import Footer from "@/components/Footer"
import SectionTransition from "@/components/SectionTransition"


export default function Home() {
  return (
    <main className="min-h-screen">
      

      <Hero />

      <SectionTransition> 
        <Achievement />
      </SectionTransition>
      

      <SectionTransition>
        <Projects />
      </SectionTransition>

      <SectionTransition>
        <About />
      </SectionTransition>
      <SectionTransition>
        <Footer />
      </SectionTransition>
    </main>
  )
}
