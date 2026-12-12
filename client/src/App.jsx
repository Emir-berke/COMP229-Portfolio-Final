import { useEffect, useState, lazy, Suspense } from "react";
import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useNavigate,
} from "react-router";

import "./App.css";

import Home from "./pages/Home";

// Lazy loading for better performance
const About = lazy(() => import("./pages/About"));
const Projects = lazy(() => import("./pages/Projects"));
const Education = lazy(() => import("./pages/Education"));
const Services = lazy(() => import("./pages/Services"));
const Contact = lazy(() => import("./pages/Contact"));
const Signin = lazy(() => import("./pages/Signin"));
const Signup = lazy(() => import("./pages/Signup"));
const AdminMessages = lazy(() => import("./pages/AdminMessages"));

import {
  getCurrentUser,
  signout,
} from "./api";

function PortfolioApp() {
  const navigate = useNavigate();

  const [user, setUser] = useState(getCurrentUser());
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    function updateUser() {
      setUser(getCurrentUser());
    }

    window.addEventListener("authChanged", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("authChanged", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  async function handleSignout() {
    setSigningOut(true);

    try {
      await signout();
    } catch (error) {
      console.error("Signout request failed:", error);
    } finally {
      setSigningOut(false);
      setUser(null);
      navigate("/");
    }
  }

  const admin = user?.role === "admin";

  return (
    <>
      <nav>
        <Link
          to="/"
          className="logo"
          aria-label="Emir Berke home"
        >
          EBP
        </Link>

        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About Me</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/education">Education</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact Me</NavLink>

        {!user && (
          <NavLink to="/signin">Sign In</NavLink>
        )}

        {admin && (
          <NavLink to="/admin/messages">
            Admin Messages
          </NavLink>
        )}

        {user && (
          <button
            type="button"
            onClick={handleSignout}
            disabled={signingOut}
          >
            {signingOut ? "Signing Out..." : "Sign Out"}
          </button>
        )}
      </nav>

      {/* Load pages only when they are needed */}
      <Suspense fallback={<p>Loading page...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />

          <Route
            path="/admin/messages"
            element={<AdminMessages />}
          />
        </Routes>
      </Suspense>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Emir Berke Peker</p>

        <a
          href="https://github.com/Emir-berke"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </footer>
    </>
  );
}

function App() {
  return (
    <HashRouter>
      <PortfolioApp />
    </HashRouter>
  );
}

export default App;