/**
 * Footer Component
 * 
 * Site footer with company information, navigation links, and newsletter signup.
 * Features responsive design and accessibility support.
 * 
 * @returns {JSX.Element} The footer component
 */

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Footer() {
  return (
    <footer id="contact" className="w-full bg-white border-t py-12" role="contentinfo">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h2 className="font-bold text-2xl mb-4">Little Lemon</h2>
            <p className="text-gray-600 leading-relaxed">
            Taste the Mediterranean, right in Chicago.
            <br /><br />
            📍 123 Flavor Street <br /> 📞 (312) 555-1234
            
            
            </p>
          </div>

          <nav aria-label="Company links">
            <h3 className="font-semibold mb-4">COMPANY</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-black transition-colors" aria-label="About Little Lemon">About</a></li>
              <li><a href="#menu" className="hover:text-black transition-colors" aria-label="View menu">Menu</a></li>
              <li><a href="#blog" className="hover:text-black transition-colors" aria-label="Read blog">Blog</a></li>
              <li><a href="#" className="hover:text-black transition-colors" aria-label="Career opportunities">Career</a></li>
            </ul>
          </nav>

          <nav aria-label="Help and support links">
            <h3 className="font-semibold mb-4">HELP</h3>
            <ul className="space-y-2 text-gray-600">
              <li><a href="#" className="hover:text-black transition-colors" aria-label="Customer support">Customer Support</a></li>
              <li><a href="#" className="hover:text-black transition-colors" aria-label="Delivery information">Delivery Details</a></li>
              <li><a href="#" className="hover:text-black transition-colors" aria-label="Terms and conditions">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-black transition-colors" aria-label="Privacy policy">Privacy Policy</a></li>
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold mb-4">NEWSLETTER</h3>
            <form className="space-y-3" aria-label="Newsletter subscription">
              <label htmlFor="newsletter-email" className="sr-only">Email address for newsletter</label>
              <Input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email address"
                className="w-full"
                aria-label="Email address"
                required
              />
              <Button 
                type="submit" 
                className="w-full bg-black text-white hover:bg-gray-800"
                aria-label="Subscribe to newsletter"
              >
                Subscribe Now
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-gray-600">
          <p>&copy; 2025, All Rights Reserved by Little Lemon</p>
        </div>
      </div>
    </footer>
  )
}

