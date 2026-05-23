import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

function Home() {
  return (
    <div className="page">
      <h1>Home Page</h1>
      <p>Welcome to our React Router application.</p>
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <h1>About Page</h1>
      <p>This page contains information about us.</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="page">
      <h1>Contact Page</h1>
      <p>You can contact us anytime.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div style={styles.app}>

        <nav style={styles.navbar}>
          <h2 style={styles.logo}>My Website</h2>

          <div style={styles.navLinks}>
            <Link to="/" style={styles.link}>
              Home
            </Link>

            <Link to="/about" style={styles.link}>
              About
            </Link>

            <Link to="/contact" style={styles.link}>
              Contact
            </Link>
          </div>
        </nav>

        {/* Content */}
        <div style={styles.content}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

      </div>
    </BrowserRouter>
  );
}

const styles = {
  app: {
    fontFamily: "Arial",
    minHeight: "100vh",
    background: "gray",
    color: "white"
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 50px",
    backgroundColor: "rgba(12, 12, 12, 0.43)",
    backdropFilter: "blur(5px)"
  },

  logo: {
    margin: 0
  },

  navLinks: {
    display: "flex",
    gap: "20px"
  },

  link: {
    textDecoration: "none",
    color: "white",
    fontSize: "18px",
    fontWeight: "bold",
    transition: "0.3s"
  },

  content: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "80vh",
    textAlign: "center"
  }
};

export default App;