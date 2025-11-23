/**
 * BookingForm Component
 * 
 * A comprehensive table reservation form for Little Lemon restaurant.
 * Features form validation, error handling, and accessibility support.
 * 
 * @param {Function} onClose - Callback function to close the booking dialog
 * @returns {JSX.Element} The booking form component
 */

import { useEffect, useRef } from "react"
import { useFormik } from "formik"
import * as Yup from "yup"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import useSubmit from "@/hooks/useSubmit"
import { useAlertContext } from "@/context/alertContext"
import { Calendar, Clock, Users, User, Mail, Phone, MessageSquare } from "lucide-react"

const BookingForm = ({ onClose }) => {
  const { isLoading, response, submit } = useSubmit()
  const { onOpen } = useAlertContext()
  const resetFormRef = useRef(null)

  /**
   * Generate available time slots for restaurant hours (5PM - 11PM)
   * Time slots are in 30-minute intervals
   */
  const timeSlots = []
  for (let hour = 17; hour <= 22; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`
      timeSlots.push(time)
    }
  }

  /**
   * Get today's date in YYYY-MM-DD format for date input min attribute
   * Prevents booking dates in the past
   */
  const getTodayDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  /**
   * Get maximum booking date (30 days from today)
   * Limits advance bookings to 30 days
   */
  const getMaxDate = () => {
    const maxDate = new Date()
    maxDate.setDate(maxDate.getDate() + 30)
    return maxDate.toISOString().split('T')[0]
  }

  /**
   * Formik configuration for form state management and validation
   * Uses Yup schema for comprehensive validation rules
   */
  const formik = useFormik({
    initialValues: {
      firstName: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "",
      specialRequests: "",
    },
    onSubmit: async (values, { resetForm }) => {
      // Store resetForm function in ref for use in useEffect
      resetFormRef.current = resetForm
      // Submit form data to API endpoint
      await submit("https://littlelemon.com/api/bookings", values)
    },
    validationSchema: Yup.object({
      firstName: Yup.string().required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      phone: Yup.string(), // Optional field
      date: Yup.string().required("Required"),
      time: Yup.string().required("Required"),
      guests: Yup.number()
        .min(1, "At least 1 guest required")
        .max(10, "Maximum 10 guests")
        .required("Required"),
      specialRequests: Yup.string(), // Optional field
    }),
  })

  /**
   * Handle form submission response
   * Shows success/error alerts and resets form on success
   */
  useEffect(() => {
    if (response) {
      // Display alert with response message
      onOpen(response.type, response.message)
      // Reset form and close dialog on successful submission
      if (response.type === "success" && resetFormRef.current) {
        resetFormRef.current()
        // Delay closing dialog to allow user to see success message
        setTimeout(() => {
          if (onClose) onClose()
        }, 1000)
      }
    }
  }, [response, onOpen, onClose])

  return (
    <form 
      onSubmit={formik.handleSubmit} 
      className="space-y-6"
      aria-label="Table reservation form"
      noValidate
    >
          <div className="grid md:grid-cols-2 gap-4">
            {/* Date Selection Field */}
            <div className="space-y-2">
              <label htmlFor="date" className="text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                Date <span className="text-red-500" aria-label="required">*</span>
              </label>
              <Input
                id="date"
                name="date"
                type="date"
                min={getTodayDate()}
                max={getMaxDate()}
                aria-required="true"
                aria-invalid={formik.touched.date && formik.errors.date ? "true" : "false"}
                aria-describedby={formik.touched.date && formik.errors.date ? "date-error" : undefined}
                {...formik.getFieldProps("date")}
                className={formik.touched.date && formik.errors.date ? "border-red-500" : ""}
              />
              {formik.touched.date && formik.errors.date && (
                <p id="date-error" className="text-sm text-red-500" role="alert">
                  {formik.errors.date}
                </p>
              )}
            </div>

            {/* Time Selection Field */}
            <div className="space-y-2">
              <label htmlFor="time" className="text-sm font-medium flex items-center gap-2">
                <Clock className="w-4 h-4" aria-hidden="true" />
                Time <span className="text-red-500" aria-label="required">*</span>
              </label>
              <Select
                value={formik.values.time}
                onValueChange={(value) => {
                  formik.setFieldValue("time", value)
                  formik.setFieldTouched("time", true)
                }}
              >
                <SelectTrigger
                  id="time"
                  aria-required="true"
                  aria-invalid={formik.touched.time && formik.errors.time ? "true" : "false"}
                  aria-describedby={formik.touched.time && formik.errors.time ? "time-error" : undefined}
                  className={`w-full ${formik.touched.time && formik.errors.time ? "border-red-500" : ""}`}
                >
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {timeSlots.map((time) => (
                    <SelectItem key={time} value={time}>
                      {time}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formik.touched.time && formik.errors.time && (
                <p id="time-error" className="text-sm text-red-500" role="alert">
                  {formik.errors.time}
                </p>
              )}
            </div>
          </div>

          {/* Number of Guests Field */}
          <div className="space-y-2">
            <label htmlFor="guests" className="text-sm font-medium flex items-center gap-2">
              <Users className="w-4 h-4" aria-hidden="true" />
              Number of Guests <span className="text-red-500" aria-label="required">*</span>
            </label>
            <Input
              id="guests"
              name="guests"
              type="number"
              min="1"
              max="10"
              aria-required="true"
              aria-invalid={formik.touched.guests && formik.errors.guests ? "true" : "false"}
              aria-describedby={formik.touched.guests && formik.errors.guests ? "guests-error" : undefined}
              {...formik.getFieldProps("guests")}
              className={formik.touched.guests && formik.errors.guests ? "border-red-500" : ""}
            />
            {formik.touched.guests && formik.errors.guests && (
              <p id="guests-error" className="text-sm text-red-500" role="alert">
                {formik.errors.guests}
              </p>
            )}
          </div>

          {/* Name Field */}
          <div className="space-y-2">
            <label htmlFor="firstName" className="text-sm font-medium flex items-center gap-2">
              <User className="w-4 h-4" aria-hidden="true" />
              Name <span className="text-red-500" aria-label="required">*</span>
            </label>
            <Input
              id="firstName"
              name="firstName"
              aria-required="true"
              aria-invalid={formik.touched.firstName && formik.errors.firstName ? "true" : "false"}
              aria-describedby={formik.touched.firstName && formik.errors.firstName ? "firstName-error" : undefined}
              {...formik.getFieldProps("firstName")}
              className={formik.touched.firstName && formik.errors.firstName ? "border-red-500" : ""}
            />
            {formik.touched.firstName && formik.errors.firstName && (
              <p id="firstName-error" className="text-sm text-red-500" role="alert">
                {formik.errors.firstName}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium flex items-center gap-2">
              <Mail className="w-4 h-4" aria-hidden="true" />
              Email Address <span className="text-red-500" aria-label="required">*</span>
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              aria-required="true"
              aria-invalid={formik.touched.email && formik.errors.email ? "true" : "false"}
              aria-describedby={formik.touched.email && formik.errors.email ? "email-error" : undefined}
              {...formik.getFieldProps("email")}
              className={formik.touched.email && formik.errors.email ? "border-red-500" : ""}
            />
            {formik.touched.email && formik.errors.email && (
              <p id="email-error" className="text-sm text-red-500" role="alert">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* Phone Field (Optional) */}
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium flex items-center gap-2">
              <Phone className="w-4 h-4" aria-hidden="true" />
              Phone (Optional)
            </label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              {...formik.getFieldProps("phone")}
            />
          </div>

          {/* Special Requests Field (Optional) */}
          <div className="space-y-2">
            <label htmlFor="specialRequests" className="text-sm font-medium flex items-center gap-2">
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Special Requests (Optional)
            </label>
            <Textarea
              id="specialRequests"
              name="specialRequests"
              rows={4}
              {...formik.getFieldProps("specialRequests")}
              placeholder="Any dietary restrictions, allergies, or special occasions?"
              aria-label="Special requests or dietary restrictions"
            />
          </div>

          {/* Form Action Buttons */}
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={isLoading}
              aria-label="Cancel booking form"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-black text-white hover:bg-gray-800"
              disabled={isLoading}
              aria-label={isLoading ? "Submitting reservation" : "Submit reservation"}
            >
              {isLoading ? "Submitting..." : "Reserve Table"}
            </Button>
          </div>
        </form>
  )
}

export default BookingForm

