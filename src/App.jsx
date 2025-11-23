import Header from './components/Header'
import HeroSection from './components/HeroSection'
import ReserveSection from './components/ReserveSection'
import MenuSection from './components/MenuSection'
import BlogSection from './components/BlogSection'
import Footer from './components/Footer'
import Alert from './components/Alert'
import BookingDialog from './components/BookingDialog'
import { AlertProvider } from './context/alertContext'
import { BookingProvider } from './context/bookingContext'
import './App.css'

function App() {
  return (
    <AlertProvider>
      <BookingProvider>
        <div className="min-h-screen bg-white">
          <Header />
          <HeroSection />
          <ReserveSection />
          <MenuSection />
          <BlogSection />
          <Footer />
          <Alert />
          <BookingDialog />
        </div>
      </BookingProvider>
    </AlertProvider>
  )
}

export default App
