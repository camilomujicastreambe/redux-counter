import ReduxProvider from './components/ReduxProvider'
import Counter from './components/Counter'

function App() {
  return (
    <ReduxProvider>
      <div className="min-h-screen min-w-screen flex md:items-center justify-center bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] px-6 pt-6 md:pt-0">
        <div className="w-full max-w-3xl text-center space-y-10">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-extrabold text-white tracking-tight">
              Counter App
            </h1>
            <p className="text-lg text-white/70">Simple counter application using Redux Toolkit</p>
          </div>

          <Counter />
        </div>
      </div>
    </ReduxProvider>
  )
}

export default App
