import "../styles/About.css"

const stats = [
  { value: "10+", label: "Courses offered" },
  { value: "20+", label: "Students enrolled" },
  { value: "98%", label: "Success rate" },
  { value: "10+", label: "Years of coaching" },
]

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-heading">
          <div>
            <p className="section-kicker">Our approach</p>
            <h2>Where deep roots meet <em>open minds.</em></h2>
          </div>
          <p className="about-heading-copy">Discover our unique approach to education that combines ancient wisdom with modern teaching methodologies.</p>
        </div>

        <div className="about-content">
          <div className="about-image">
            <div className="image-decoration top-left" />
            <div className="image-decoration bottom-right" />
            <div className="about-image-frame">
              <img src="/about.jpg" alt="Students learning with a teacher at GurukulaViriksham" />
              <div className="about-image-tag"><span /> Learning with intention</div>
            </div>
            <div className="about-image-note"><strong>01</strong><span>From curiosity<br />to confidence</span></div>
          </div>

          <div className="about-text">
            <p className="about-lede">Founded in 2024, GurukulaViriksham Academy was established with a vision to create an educational institution that honors the ancient Gurukula system while embracing modern educational practices.</p>
            <p>Our name reflects our philosophy — “Gurukula” representing the traditional teacher-student relationship, and “Viriksham” meaning tree, symbolizing growth and knowledge.</p>
            <p>We believe in holistic development that nurtures not just academic excellence but also character, values, and life skills. Our curriculum is designed to prepare students for global challenges while staying rooted in cultural values.</p>
            <a className="text-link" href="#vision-&-mission">Explore our philosophy <span aria-hidden="true">↗</span></a>

            <div className="stats">
              {stats.map((stat) => (
                <div className="stat-item" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
