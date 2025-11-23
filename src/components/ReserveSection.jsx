import { Button } from "@/components/ui/button"
import { Calendar, FileText, CheckCircle } from "lucide-react"
import { useBookingContext } from "@/context/bookingContext"

export default function ReserveSection() {
  const { onOpen } = useBookingContext()
  const steps = [
    {
      icon: Calendar,
      title: "Choose Date & Time",
      description: "Select your preferred dining time with our easy calendar picker."
    },
    {
      icon: FileText,
      title: "Add Details",
      description: "Tell us your party size and contact information."
    },
    {
      icon: CheckCircle,
      title: "Get Confirmed",
      description: "Receive instant confirmation via email and SMS."
    }
  ]

  return (
    <section className="w-full bg-gray-50 py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-black mb-4">
            Reserve Your Table in Minutes
          </h2>
          <p className="text-lg text-gray-600">
            Simple, fast, and reliable. Get instant confirmation and real-time availability.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-black text-white mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-black text-white hover:bg-gray-800"
            onClick={onOpen}
          >
            Reserve a Table
          </Button>
        </div>
      </div>
    </section>
  )
}

