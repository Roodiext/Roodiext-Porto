
import About from "@/components/WorkPorto/About"
import Experience from "@/components/AboutMe/Experience"
import Projects from "@/components/WorkPorto/Projects"
import Hobbies from "@/components/AboutMe/Hobbies"
import Skills from "@/components/AboutMe/Skills"
import Footer from "@/components/Footer"
import SectionTransition from "@/components/SectionTransition"


export default function AboutMe() {
  return (
    <main className="min-h-screen">

      <SectionTransition>
        <About />
      </SectionTransition>

      <SectionTransition>
        <Experience />
      </SectionTransition>

      <SectionTransition>
        <Projects />
      </SectionTransition>

      <SectionTransition>
        <Hobbies />
      </SectionTransition>

      <SectionTransition>
        <Skills />
      </SectionTransition>

      <SectionTransition>
        <Footer />
      </SectionTransition>
    </main>
  )
}
