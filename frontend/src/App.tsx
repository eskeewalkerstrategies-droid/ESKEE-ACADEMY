import { useCallback, useState } from 'react'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { QuickEnquiry } from './components/QuickEnquiry'
import { Tools } from './components/Tools'
import { Stats } from './components/Stats'
import { Courses } from './components/Courses'
import { Audience } from './components/Audience'
import { LearnByDoing } from './components/LearnByDoing'
import { HowItWorks } from './components/HowItWorks'
import { Mentors } from './components/Mentors'
import { Testimonials } from './components/Testimonials'
import { Faq } from './components/Faq'
import { FinalCta } from './components/FinalCta'
import { Footer } from './components/Footer'
import { StickyBar } from './components/StickyBar'

export default function App() {
  // Course chosen from a course card. Pre-fills both enquiry forms.
  const [selectedCourse, setSelectedCourse] = useState<string>('')

  const chooseCourse = useCallback((id: string) => {
    setSelectedCourse(id)
    document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <QuickEnquiry selectedCourse={selectedCourse} onCourseChange={setSelectedCourse} />
        <Tools />
        <Stats />
        <Courses onChoose={chooseCourse} />
        <Audience />
        <LearnByDoing />
        <HowItWorks />
        <Mentors />
        <Testimonials />
        <Faq />
        <FinalCta selectedCourse={selectedCourse} onCourseChange={setSelectedCourse} />
      </main>
      <Footer />
      <StickyBar />
    </>
  )
}
