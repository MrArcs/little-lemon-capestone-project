import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useAlertContext } from "@/context/alertContext"

/**
 * This is a global component that uses context to display a global alert message.
 */
function Alert() {
  const { isOpen, type, message, onClose } = useAlertContext()
  const isSuccess = type === "success"

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className={isSuccess ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}>
        <DialogHeader>
          <DialogTitle className={isSuccess ? "text-green-800" : "text-red-800"}>
            {isSuccess ? 'All good!' : 'Oops!'}
          </DialogTitle>
          <DialogDescription className={`${isSuccess ? "text-green-700" : "text-red-700"} mt-2`}>
            {message}
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}

export default Alert

