import { connect } from 'react-redux'
import type { RootState } from '@/store'
import { increment, decrement } from '@/slices/counterSlice'
import { Minus, Plus } from 'lucide-react'

interface CounterProps {
  count: number
  increment: () => void
  decrement: () => void
}

function Counter({ count, increment, decrement }: CounterProps) {
  return (
    <div className="relative rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-10 md:p-14">
      {/* Display */}
      <div className="mb-10">
        <div className="text-sm uppercase tracking-widest text-white/60 mb-2">Current Count</div>
        <div className="text-7xl md:text-8xl font-extrabold text-white">{count}</div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-6">
        <button
          onClick={decrement}
          className="h-16 rounded-xl flex items-center justify-center gap-2 bg-white text-black font-semibold transition-all hover:bg-white/90 shadow-lg cursor-pointer"
        >
          <Minus className="h-5 w-5" />
          Decrease
        </button>

        <button
          onClick={increment}
          className="h-16 rounded-xl flex items-center justify-center gap-2 bg-white text-black font-semibold transition-all hover:bg-white/90 shadow-lg cursor-pointer"
        >
          <Plus className="h-5 w-5" />
          Increase
        </button>
      </div>
    </div>
  )
}

const mapStateToProps = (state: RootState) => ({
  count: state.counter.value,
})

const mapDispatchToProps = {
  increment,
  decrement,
}

export default connect(mapStateToProps, mapDispatchToProps)(Counter)
