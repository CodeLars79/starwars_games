import './Footer.css'

const Footer = () => {
  return (
    <footer>
      <p>
        <img
          src="/assets/XwingStream.png"
          alt="X-wing-stream"
          className="FooterLogo"
        />
        2024 ©️ Crafted by{' '}
        <a href="https://larsdev.netlify.app" target="blank">
          Lars Sørensen
        </a>{' '}
        <img src="/assets/Xwing.png" alt="X-wing" className="FooterLogo" />
      </p>
    </footer>
  )
}

export default Footer
