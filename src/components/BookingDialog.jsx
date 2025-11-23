import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import BookingForm from "./BookingForm"
import { useBookingContext } from "@/context/bookingContext"

export default function BookingDialog() {
  const { isOpen, onClose } = useBookingContext()

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold">Reserve Your Table</DialogTitle>
        </DialogHeader>
        <BookingForm onClose={onClose} />
      </DialogContent>
    </Dialog>
  )
}

