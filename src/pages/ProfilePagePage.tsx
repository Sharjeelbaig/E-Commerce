import { motion } from "framer-motion";
import { Div } from "@components/ui/Div";
import { Avatar } from "@components/ui/Avatar";
import { Skeleton } from "@components/ui/Skeleton";

export function ProfilePagePage() {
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
        <Div className="flex flex-col md:flex-row h-screen">
  <Div className="md:w-1/3 p-4 bg-gray-100">
    <Avatar size="lg" variant="circle" className="mb-2" />
    <Skeleton variant="text" width="75%" className="mb-2" />
    <Skeleton variant="text" width="50%" />
  </Div>
  <Div className="flex-1 p-4 bg-white">
    <Skeleton variant="rounded" height="1.25rem" width="100%" className="mb-4" />
    <Div className="space-y-2">
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="75%" />
    </Div>
    <Div className="mt-6 flex flex-col sm:flex-row sm:justify-end space-y-2 sm:space-y-0 sm:space-x-2">
      <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
      <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
    </Div>
  </Div>
</Div>
      </motion.div>
    </motion.div>
  )
}
