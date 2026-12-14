import { HashRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Work from './pages/Work'
import Resume from './pages/Resume'
import Header from './components/Header'
import './index.css'

function App() {
  return (
    <HashRouter>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/About" element={<About />} />
      <Route path="/Work" element={<Work />} />
      <Route path="/Resume" element={<Resume />} />
    </Routes>
    <footer />
    </HashRouter>
  )
}

export default App
