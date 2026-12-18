import Header from './components/header'
import Home from './pages/Home'
import Footer from './components/footer'
import Whatsapp from './components/whatsapp'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sermons from './pages/Sermons'
import Ministries from './pages/Ministries'
import About from './pages/About'
import Contact from './pages/Contact'
import Events from './pages/Events'
import Articles from './pages/Articles'

function App() {
    return (
        <BrowserRouter>
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/sermons" element={<Sermons />} />
                    <Route path="/ministries" element={<Ministries />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/articles" element={<Articles />} />
                    <Route path="/articles/:slug" element={<Articles />} />
                </Routes>
            </main>
            <Footer />
            <Whatsapp />
        </BrowserRouter>
    )
}

export default App
