import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Livres from './components/Livres'
import Boutique from './components/Boutique'
import Footer from './components/Footer'

function App() {
  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#0f0f0f', color: '#e8e8e8' }}>
      <Header />
      
      <main className="flex-1">
        <Hero />
        <Livres />
        <Boutique />
      </main>

      <Footer />
    </div>
  )
}

export default App
