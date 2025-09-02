import { useState, useEffect, useRef } from 'react'

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-indigo-700 mb-6 drop-shadow">
          Counter with Auto Update
        </h1>
        <Counter initial={0} step={1} interval={1000} />
      </div>
    </div>
  )
}

function Counter({ initial = 0, step = 1, interval = 1000 }) {
  const [count, setCount] = useState(initial)
  const [isRunning, setIsRunning] = useState(true)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setCount((prev) => prev + step)
      }, interval)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [isRunning, step, interval])

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 text-center border border-gray-200">
      <p className="text-4xl font-extrabold text-gray-800 mb-4">
        {count}
      </p>

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => setIsRunning(true)}
          disabled={isRunning}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition"
        >
          Start
        </button>
        <button
          onClick={() => setIsRunning(false)}
          disabled={!isRunning}
          className="px-4 py-2 rounded-xl bg-yellow-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-yellow-600 transition"
        >
          Pause
        </button>
        <button
          onClick={() => setCount(initial)}
          className="px-4 py-2 rounded-xl bg-red-500 text-white font-medium hover:bg-red-600 transition"
        >
          Reset
        </button>
        <button
          onClick={() => setCount((c) => c + step)}
          className="px-4 py-2 rounded-xl bg-green-500 text-white font-medium hover:bg-green-600 transition"
        >
          +{step} (manual)
        </button>
      </div>

      <p className="mt-4 text-sm text-gray-500">
        Automatically updates every {interval / 1000} second(s).
      </p>
    </div>
  )
}
