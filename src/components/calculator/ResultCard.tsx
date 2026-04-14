import { motion, AnimatePresence } from "framer-motion"
import { CalculationResult } from "@/hooks/useSaltCalculator"

interface ResultCardProps {
  result: CalculationResult
  poolStatus: "low" | "warning" | "normal" | "high" | "unknown"
}

export function ResultCard({ result, poolStatus }: ResultCardProps) {
  if (result.status !== "ok" || poolStatus !== "low") return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="relative overflow-hidden rounded-3xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900/50 dark:bg-red-950/20"
      >
        <div className="absolute -right-4 -top-4 opacity-10">
          <div className="size-24 rounded-full bg-red-500" />
        </div>
        
        <p className="mb-1 text-sm font-medium text-red-600 dark:text-red-400">ปริมาณที่ควรเติม</p>
        
        <div className="mb-2 flex items-baseline justify-center gap-2">
          <motion.span 
            key={result.roundedBags}
            initial={{ scale: 1.2, color: "#ef4444" }}
            animate={{ scale: 1, color: "inherit" }}
            className="text-5xl font-black tracking-tight text-red-600 dark:text-red-500"
          >
            {result.roundedBags}
          </motion.span>
          <span className="text-xl font-bold text-red-700 dark:text-red-500">กระสอบ</span>
        </div>

        <div className="flex flex-col gap-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            น้ำหนักเกลือรวม: <span className="text-slate-700 dark:text-slate-200">{result.requiredSaltKg.toFixed(1)} kg</span>
          </p>
          <p className="text-[10px] text-slate-400">
            (คำนวณจากกระสอบละ {result.requiredSaltKg / result.exactBags} kg)
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
