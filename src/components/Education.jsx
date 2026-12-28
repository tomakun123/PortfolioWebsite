import { EDUCATION, COURSEWORK } from "../data/coursework";

// The degree on one line, then the major and minors side by side with a few
// key courses under each
export default function Education() {
  return (
    <section
      id="education"
      tabIndex={-1}
      aria-labelledby="education-heading"
      className="mx-auto max-w-[1248px] scroll-mt-6 px-6 pb-16 outline-none sm:pb-20"
    >
      <h2 id="education-heading" className="text-4xl font-[650] tracking-tight sm:text-[2.875rem]">
        Education
      </h2>
      <p className="mt-3 sm:text-lg">
        <span className="font-semibold">{EDUCATION.school}</span>
        <span className="block text-muted">
          {EDUCATION.degree}, {EDUCATION.date}, GPA {EDUCATION.gpa}
        </span>
      </p>

      <dl className="mt-8 grid gap-x-9 gap-y-7 md:grid-cols-3">
        {COURSEWORK.map((c) => (
          <div key={c.category} className="border-t-4 border-cobalt pt-4">
            <dt>
              <span className="block text-muted">{c.kind}</span>
              <span className="text-[1.75rem] font-[650] leading-tight tracking-tight text-cobalt lg:text-[2rem]">
                {c.category}
              </span>
            </dt>
            <dd className="mt-2">
              <ul className="space-y-0.5 sm:text-lg">
                {c.courses
                  .filter((course) => course.highlight)
                  .map((course) => (
                    <li key={course.name}>{course.highlight}</li>
                  ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
