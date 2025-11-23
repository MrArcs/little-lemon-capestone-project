/**
 * HeroSection Component
 *
 * Main hero section displaying restaurant branding, description, and call-to-action.
 * Features responsive design and accessibility support.
 *
 * @returns {JSX.Element} The hero section component
 */

import { Button } from "@/components/ui/button";
import { Calendar, Clock, Stars } from "lucide-react";
import { useBookingContext } from "@/context/bookingContext";

export default function HeroSection() {
  const { onOpen } = useBookingContext();

  return (
    <section
      className="w-full bg-white py-16"
      aria-label="Restaurant introduction"
    >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-4 items-center">
          <div className="space-y-6">
            <h1 className="text-6xl font-bold text-black">Little Lemon</h1>
            <h2 className="text-2xl text-gray-700">
              Chicago's Premier Mediterranean Experience
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Experience authentic Mediterranean cuisine crafted with
              locally-sourced ingredients and time-honored family recipes. Our
              warm, inviting atmosphere makes every meal a celebration of flavor
              and tradition.
            </p>

            {/* Social Proof Section */}
            <div
              className="flex items-center gap-3 py-4 w-96"
              aria-label="Customer testimonials"
            >
              <img
                src="/images/avatar_stack.png"
                alt="Customer avatars"
                className="h-10 w-auto"
                aria-hidden="true"
              />
              <span className="text-sm text-gray-600">
                Join with 4600+ Developers and start getting feedbacks right
                now.
              </span>
            </div>

            <Button
              size="lg"
              className="bg-black text-white hover:bg-gray-800 w-96"
              onClick={onOpen}
              aria-label="Open table reservation form"
            >
              <Calendar className="mr-2" aria-hidden="true" />
              Reserve a Table
            </Button>

            <div className="flex items-center gap-8 pt-4 w-96">
              <div className="text-sm flex items-center">
                <Clock className="mr-2" aria-hidden="true" /> Open Daily
                <span className="text-gray-600 ml-1"> 5PM - 11PM</span>
              </div>
              <div className="text-sm  flex items-center">
                <Stars className="mr-2" aria-hidden="true" /> 4.8/5
                <span className="text-gray-600 ml-1"> 2,450 reviews</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/images/right_illustration.png"
                alt="Mediterranean cuisine featuring fresh ingredients and traditional dishes at Little Lemon restaurant"
                loading="lazy"
              />
            </div>
            <div
              className="absolute -bottom-4 -right-4 w-96 h-96 bg-gray-100 rounded-full opacity-50"
              aria-hidden="true"
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
