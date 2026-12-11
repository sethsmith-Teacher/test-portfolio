import { Link } from "react-router-dom"   

function Header() {
  return (
    <header className="bg-fuchsia-900 text-black p-6">
      <nav className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Work">Work</Link>
        <Link to="/Resume">Resume</Link>
      </nav>
    </header>

  )
}

export default Header