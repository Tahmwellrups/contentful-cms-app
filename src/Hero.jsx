import heroImg from './assets/hero.svg'

function Hero() {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Contentful CMS is a powerful content management platform that
            enables you to create, manage, and deliver digital content across
            websites and applications. It offers flexible content modeling, easy
            integration, and a user-friendly interface for teams to collaborate
            efficiently.
          </p>          
        </div>
        <div className='img-container'>
            <img src={heroImg} alt="hero-image" className='img'/>
        </div>
      </div>
    </section>
  )
}

export default Hero
