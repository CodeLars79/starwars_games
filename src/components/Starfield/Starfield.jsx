import './Starfield.css'

// Purely decorative deep-space background with tiled, twinkling stars.
// Rendered once, fixed behind everything else.
const Starfield = () => {
  return (
    <div className="starfield" aria-hidden="true">
      <div className="stars stars--small" />
      <div className="stars stars--medium" />
      <div className="stars stars--large" />
    </div>
  )
}

export default Starfield
