import NovaCanvas from '../nova/NovaCanvas'

/**
 * Hero — Day 2 final.
 * Nova renders idle, centered, at the tuned Y position.
 * Full hero composition (text, background, petals, scroll cue)
 * lands in Day 4.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        width: '100%',
        position: 'relative',
        background: '#FFFFFF',
      }}
    >
      <div style={{ position: 'absolute', inset: 0 }}>
        <NovaCanvas animation="idle" transparent={false} position={[0, -1, 0]} />
      </div>
    </section>
  )
}