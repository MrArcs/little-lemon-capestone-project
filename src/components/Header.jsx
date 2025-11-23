/**
 * Header Component
 * 
 * Main navigation header for Little Lemon restaurant website.
 * Includes logo, navigation links, and booking button.
 * 
 * @returns {JSX.Element} The header component
 */

import { Button } from "@/components/ui/button"
import { useBookingContext } from "@/context/bookingContext"

export default function Header() {
  const { onOpen } = useBookingContext()

  /**
   * Handle smooth scroll to section
   * @param {string} sectionId - The ID of the section to scroll to
   */
  const handleScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="w-full border-b bg-white" role="banner">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold" aria-label="Little Lemon Restaurant">
          <span className="text-orange-500"> / </span> LITTLE LEMON
        </div>
        <nav 
          className="hidden md:flex items-center gap-6" 
          role="navigation"
          aria-label="Main navigation"
        >
          <a 
            href="#menu" 
            className="text-gray-700 hover:text-black transition-colors"
            onClick={(e) => {
              e.preventDefault()
              handleScrollToSection('menu')
            }}
            aria-label="Navigate to menu section"
          >
            Menu
          </a>
          <a 
            href="#blog" 
            className="text-gray-700 hover:text-black transition-colors"
            onClick={(e) => {
              e.preventDefault()
              handleScrollToSection('blog')
            }}
            aria-label="Navigate to blog section"
          >
            Community Blog
          </a>
          <a 
            href="#contact" 
            className="text-gray-700 hover:text-black transition-colors"
            onClick={(e) => {
              e.preventDefault()
              handleScrollToSection('contact')
            }}
            aria-label="Navigate to contact section"
          >
            Contact
          </a>
          <a 
            href="#login" 
            className="text-gray-700 hover:text-black transition-colors"
            aria-label="Navigate to login page"
          >
            Login
          </a>
        </nav>
        <Button 
          variant="outline" 
          className="ml-4"
          onClick={onOpen}
          aria-label="Open table reservation form"
        >
          Reserve Table
        </Button>
      </div>
    </header>
  )
}

