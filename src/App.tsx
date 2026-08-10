import { useState } from 'react'

const features = [
  {
    title: 'Instant HMR',
    description: 'Edit any file under src/ and the browser updates without a reload.',
  },
  {
    title: 'Typed end to end',
    description: 'TypeScript in strict mode, checked by npm run typecheck.',
  },
  {
    title: 'Production build',
    description: 'npm run build emits an optimized bundle into dist/.',
  },
]

export function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">solace-demo</p>
        <h1>The dev server is running.</h1>
        <p className="lede">
          A minimal Vite + React + TypeScript starting point. Everything below is a
          placeholder you can safely replace.
        </p>
        <button className="counter" type="button" onClick={() => setCount((c) => c + 1)}>
          Clicked {count} {count === 1 ? 'time' : 'times'}
        </button>
      </section>

      <section className="features">
        {features.map((feature) => (
          <article key={feature.title} className="card">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>
    </main>
  )
}
