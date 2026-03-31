import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import DayoCaseStudy from './pages/DayoCaseStudy'

export default function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/dayo" element={<DayoCaseStudy />} />
      </Routes>
    </>
  )
}
