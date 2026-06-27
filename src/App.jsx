function App() {
  return (
    <div
    
      style={{
        backgroundColor: "#020617",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* GLOWING BACKGROUND */}
<div
  style={{
    position: "fixed",
    top: "10%",
    left: "-120px",
    width: "350px",
    height: "350px",
    background: "#06b6d4",
    borderRadius: "50%",
    filter: "blur(100px)",
    opacity: 0.35,
    zIndex: -1,
  }}
></div>

<div
  style={{
    position: "fixed",
    top: "50%",
    right: "-120px",
    width: "350px",
    height: "350px",
    background: "#7c3aed",
    borderRadius: "50%",
    filter: "blur(100px)",
    opacity: 0.30,
    zIndex: -1,
  }}
></div>
{/* FLOATING CODING SYMBOLS */}
<div
  style={{
    position: "fixed",
    top: "12%",
    left: "6%",
    color: "rgba(34,211,238,0.18)",
    fontSize: "50px",
    fontWeight: "bold",
    zIndex: 0,
    pointerEvents: "none",
  }}
>
  {"</>"}
</div>

<div
  style={{
    position: "fixed",
    top: "28%",
    right: "8%",
    color: "rgba(255,255,255,0.12)",
    fontSize: "40px",
    fontWeight: "bold",
    zIndex: 0,
    pointerEvents: "none",
  }}
>
  Python
</div>

      {/* NAVBAR */}
<nav
  style={{
    position: "sticky",
    top: 0,
    zIndex: 1000,
    backgroundColor: "#020617",
    padding: "20px 50px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "1px solid #1e293b",
    zIndex: 1000,
  }}
>
  <h2 style={{ color: "#22d3ee" }}>
    Arshiya Portfolio
  </h2>

  <div
    style={{
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
    }}
  >
    <a
  href="#about"
  style={navStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.color = "#22d3ee";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.color = "white";
  }}
>
  About
</a>
    <a
  href="#skills"
  style={navStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.color = "#22d3ee";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.color = "white";
  }}
>
  Skills
</a>
    <a
  href="#projects"
  style={navStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.color = "#22d3ee";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.color = "white";
  }}
>
  Projects
</a>
    <a
  href="#education"
  style={navStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.color = "#22d3ee";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.color = "white";
  }}
>
  Education
</a>
    <a
  href="#contact"
  style={navStyle}
  onMouseEnter={(e) => {
    e.currentTarget.style.color = "#22d3ee";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.color = "white";
  }}
>
  Contact
</a>
  </div>
</nav>
      {/* HERO SECTION */}
      <section
        style={{
          padding: "40px 60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        <div style={{ flex:1,maxWidth: "600px",lineHeight: "1.8" }}>
          <h1 style={{ fontSize: "55px", marginBottom: "10px" }}>
            Arshiya Parveen Shaik
          </h1>

          <h2 style={{ color: "#22d3ee", fontSize: "30px" }}>
            Python Developer & Data Analyst
          </h2>

          <p
            style={{
              marginTop: "20px",
              color: "#cbd5e1",
              fontSize: "20px",
              lineHeight: "1.8",
            }}
          >
            Building Real-World Solutions with Python & Data.
            Passionate about Python development, data analysis,
            and creating meaningful applications.
          </p>

          <div
            style={{
              display: "flex",
              gap: "15px",
              marginTop: "30px",
              flexWrap: "wrap",
            }}
          >
            
          <a
  href="/resume(3).pdf"
  download
  style={{
    backgroundColor: "#06b6d4",
    border: "none",
    padding: "14px 24px",
    borderRadius: "12px",
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
  }}
>
  Resume
</a>

            <a
              href="https://github.com/arshiya554"
              target="_blank"
              style={buttonStyle}
              onMouseEnter={(e) =>
  (e.target.style.backgroundColor = "#1e293b")
}
onMouseLeave={(e) =>
  (e.target.style.backgroundColor =
    "rgba(255,255,255,0.05)")
}
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/arshiya-parveen-shaikh-821ab6315/"
              target="_blank"
              style={buttonStyle}
              onMouseEnter={(e) =>
  (e.target.style.backgroundColor = "#1e293b")
}
onMouseLeave={(e) =>
  (e.target.style.backgroundColor =
    "rgba(255,255,255,0.05)")
}
            >
              LinkedIn
            </a>
          </div>
        </div>

        <img
          src="/profile.jpg"
          alt="Arshiya"
          style={{
            width: "220px",
            height: "220px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "4px solid #22d3ee",
          }}
        />
      </section>

      {/* ABOUT */}
      <section id="about" style={sectionStyle}>
        <h2 style={headingStyle}>About Me</h2>
        <p style={paragraphStyle}>
  I am a MCA student at Kishkindha University with a strong
  interest in Python development, data analysis, and software
  development. I enjoy building practical applications and
  solving real-world problems through technology.

  <br /><br />

  I have worked on projects such as a Spotify Music Analyser,
  a Hotel Room Booking Website using the MERN stack, and a
  Chess Game in Python, which helped me strengthen my
  programming, database, and problem-solving skills.

  <br /><br />

  I am continuously improving my technical knowledge in Python,
  SQL, NoSQL, web technologies, and software development while
  actively preparing for internships and placement
  opportunities as a Python Developer or Data Analyst.
</p>
      </section>

      {/* SKILLS */}
      <section id="skills" style={sectionStyle}>
        <h2 style={headingStyle}>Skills</h2>

        <div style={skillsContainer}>
          {[
            "Python",
            "SQL",
            "NoSQL",
            "DBMS",
            "HTML",
            "CSS",
            "Java (Basics)",
            "C",
          ].map((skill) => (
            <div
  key={skill}
  style={skillBox}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-6px)";
    e.currentTarget.style.border =
      "1px solid #22d3ee";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)";
    e.currentTarget.style.border =
      "1px solid rgba(34,211,238,0.3)";
  }}
>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={sectionStyle}>
        <h2 style={headingStyle}>Projects</h2>

        <div style={projectContainer}>
          <div
  style={projectCard}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-10px)";
    e.currentTarget.style.border =
      "1px solid #22d3ee";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)";
    e.currentTarget.style.border =
      "1px solid #334155";
  }}
>
            <h3>Spotify Music Analyser</h3>
            <p>
              Python-based application for analyzing Spotify
              music data using APIs and visual insights.
            </p>
          </div>

          <div
  style={projectCard}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-10px)";
    e.currentTarget.style.border =
      "1px solid #22d3ee";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)";
    e.currentTarget.style.border =
      "1px solid #334155";
  }}
>
            <h3>Hotel Room Booking Website</h3>
            <p>
              MERN stack project for booking hotel rooms with
              web-based functionality.
            </p>
          </div>

          <div
  style={projectCard}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform =
      "translateY(-10px)";
    e.currentTarget.style.border =
      "1px solid #22d3ee";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform =
      "translateY(0px)";
    e.currentTarget.style.border =
      "1px solid #334155";
  }}
>
            <h3>Chess Game</h3>
            <p>
              Mini project developed in Python implementing
              chess game logic.
            </p>
          </div>
        </div>
      </section>
            {/* EDUCATION */}
      <section id="Education" style={sectionStyle}>
        <h2 style={headingStyle}>Education</h2>

        <div style={projectContainer}>
          <div style={projectCard}>
            <h3>MCA (2025–2027)</h3>
            <p>Kishkindha University</p>
            <p>CGPA: 8.2</p>
          </div>

          <div style={projectCard}>
            <h3>BCA (Graduated 2025)</h3>
            <p>Indo American Degree College</p>
            <p>CGPA: 9.2</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={sectionStyle}>
        <h2 style={headingStyle}>Contact Me</h2>

        <p style={paragraphStyle}>
          📧 Email: arshiyashaik229@gmail.com
        </p>

        <p style={paragraphStyle}>
          💻 GitHub:
          https://github.com/arshiya554
        </p>

        <p style={paragraphStyle}>
          🔗 LinkedIn:
          https://www.linkedin.com/in/arshiya-parveen-shaikh-821ab6315/
        </p>
      </section>
      {/* FOOTER */}
<footer
  style={{
    textAlign: "center",
    padding: "30px",
    marginTop: "20px",
    borderTop: "1px solid #1e293b",
    color: "#94a3b8",
  }}
>
  © 2026 Arshiya Parveen Shaik | Built with ❤️ using React
</footer>
    </div>
    
  );
  
}

/* STYLES */
const buttonStyle = {
  backgroundColor: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.15)",
  padding: "14px 24px",
  borderRadius: "12px",
  color: "white",
  textDecoration: "none",
  backdropFilter: "blur(10px)",
  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  transition: "0.3s ease",
};
const sectionStyle = {
  padding: "45px 60px",
};

const headingStyle = {
  fontSize: "36px",
  color: "#22d3ee",
  marginBottom: "20px",
};

const paragraphStyle = {
  color: "#cbd5e1",
  fontSize: "18px",
  lineHeight: "1.8",
};

const skillsContainer = {
  display: "flex",
  flexWrap: "wrap",
  gap: "15px",
};

const skillBox = {
  background: "linear-gradient(145deg, #0f172a, #111827)",
  padding: "16px 28px",
  borderRadius: "14px",
  border: "1px solid rgba(34,211,238,0.3)",
  color: "#e2e8f0",
  fontWeight: "bold",
  transition: "0.3s ease",
  cursor: "pointer",
  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
};

const projectContainer = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap",
};

const projectCard = {
  backgroundColor: "#0f172a",
  padding: "25px",
  borderRadius: "18px",
  width: "300px",
  border: "1px solid #334155",
  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  transition: "0.3s ease",
  cursor: "pointer",
};

const navStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "16px",
  transition: "0.3s ease",
};
export default App;