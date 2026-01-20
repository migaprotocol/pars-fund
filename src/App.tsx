import { Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { Allocations } from './pages/Allocations'
import { Performance } from './pages/Performance'
import { Strategies } from './pages/Strategies'
import { Docs } from './pages/Docs'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/allocations" element={<Allocations />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/strategies" element={<Strategies />} />
          <Route path="/docs" element={<Docs />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
