import { site } from '../content/site'
import { EnrollForm } from './EnrollForm'

type Props = {
  selectedCourse: string
  onCourseChange: (id: string) => void
}

/** Compact enquiry bar that overlaps the bottom of the hero card. */
export function QuickEnquiry({ selectedCourse, onCourseChange }: Props) {
  return (
    <div className="container quick-wrap">
      <div className="quick">
        <div className="quick__head">
          <div className="quick__title">
            {site.quick.title}
            <span>{site.quick.sub}</span>
          </div>
          <span className="chip chip--olive">Free · No obligation</span>
        </div>
        <EnrollForm idPrefix="quick" compact selectedCourse={selectedCourse} onCourseChange={onCourseChange} />
      </div>
    </div>
  )
}
