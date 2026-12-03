import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-slate-100">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          AdminV5 Frontend
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          React + TypeScript + Tailwind CSS siap digunakan.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => setCount((c) => c + 1)}
            className="cursor-pointer rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-500 active:scale-95"
          >
            Count is {count}
          </button>
        </div>

        <p className="mt-6 text-xs text-slate-500">
          Edit <code className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">src/App.tsx</code> untuk mulai mengembangkan.
        </p>
      </div>
    </main>
  )
}

export default App
