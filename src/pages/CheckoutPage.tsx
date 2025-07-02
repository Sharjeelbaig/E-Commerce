import { motion } from "framer-motion";
import { Div } from "@components/ui/Div";

export function CheckoutPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Div className="flex flex-col h-screen overflow-hidden">
  <Div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Header
  </Div>
  <Div className="flex-1 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
    Content
  </Div>
</Div>
      </motion.div>
    </motion.div>
  )
}
