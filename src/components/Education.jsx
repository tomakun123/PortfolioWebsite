import { EDUCATION, COURSEWORK } from "../data/coursework";

// Sits between the intro and Experience: the degree on the left, then one row
// per major or minor with its courses, like a short transcript.
export default function Education() {
  return (
    <section
      id="education"
      tabIndex={-1}
      aria-labelledby="education-heading"
      className="mx-auto grid max-w-[1248px] scroll-mt-6 gap-x-11 gap-y-7 px-6 pb-16 outline-none sm:pb-20 lg:grid-cols-[250px_1fr]"
    >
      <div>
        <h2 id="education-heading" className="text-4xl font-[650] tracking-tight sm:text-[2.875rem]">
          Education
        </h2>
        <p className="mt-4 text-xl font-semibold leading-snug">{EDUCATION.school}</p>
        <p className="mt-1 sm:text-lg">{EDUCATION.degree}</p>
        <p className="mt-1 text-muted">
          {EDUCATION.date}
          <br />
          GPA {EDUCATION.gpa}
        </p>
      </div>

      <dl className="border-b border-coal/20 lg:mt-2">
        {COURSEWORK.map((c) => (
          <div
            key={c.category}
            className="grid gap-x-8 gap-y-2 border-t border-coal/20 py-4 sm:grid-cols-[212px_1fr]"
          >
            <dt>
              <span className="block text-muted">{c.kind}</span>
              <span className="text-xl font-semibold leading-snug text-cobalt">{c.category}</span>
            </dt>
            <dd>
              {/* A comma-separated line on phones, two columns from sm up */}
              <ul className="gap-x-8 sm:columns-2">
                {c.courses.map((course) => (
                  <li key={course.name} className="inline not-last:after:content-[',_'] sm:block sm:break-inside-avoid sm:pb-1 sm:not-last:after:content-none">
                    {course.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
