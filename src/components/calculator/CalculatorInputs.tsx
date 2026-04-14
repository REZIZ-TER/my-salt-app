import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { motion, AnimatePresence } from "framer-motion"

interface CalculatorInputsProps {
  mode: "quick" | "normal"
  currentSalinity: string
  setCurrentSalinity: (val: string) => void
  poolVolumeM3: string
  setPoolVolumeM3: (val: string) => void
  targetSalinity: string
  setTargetSalinity: (val: string) => void
  saltPerBagKg: string
  setSaltPerBagKg: (val: string) => void
}

export function CalculatorInputs({
  mode,
  currentSalinity,
  setCurrentSalinity,
  poolVolumeM3,
  setPoolVolumeM3,
  targetSalinity,
  setTargetSalinity,
  saltPerBagKg,
  setSaltPerBagKg,
}: CalculatorInputsProps) {
  return (
    <div className="space-y-4">
      <AnimatePresence mode="wait">
        {mode === "quick" ? (
          <motion.div
            key="quick"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-4"
          >
            <div className="space-y-2">
              <Label className="text-sm font-semibold">ค่าเกลือปัจจุบัน (ppt)</Label>
              <Input
                className="h-12 rounded-xl text-lg font-medium"
                inputMode="decimal"
                placeholder="เช่น 2.8"
                type="number"
                value={currentSalinity}
                onChange={(e) => setCurrentSalinity(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">ปริมาตรสระ (m³)</Label>
              <Input
                className="h-12 rounded-xl text-lg font-medium"
                inputMode="decimal"
                placeholder="เช่น 100"
                type="number"
                value={poolVolumeM3}
                onChange={(e) => setPoolVolumeM3(e.target.value)}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="normal"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-2">
              <Label className="text-sm font-semibold">ค่าเกลือปัจจุบัน</Label>
              <Input
                className="h-12 rounded-xl text-lg"
                inputMode="decimal"
                type="number"
                value={currentSalinity}
                onChange={(e) => setCurrentSalinity(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">ค่าเป้าหมาย (ppt)</Label>
              <Input
                className="h-12 rounded-xl text-lg"
                inputMode="decimal"
                type="number"
                value={targetSalinity}
                onChange={(e) => setTargetSalinity(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">ปริมาตร (m³)</Label>
              <Input
                className="h-12 rounded-xl text-lg"
                inputMode="decimal"
                type="number"
                value={poolVolumeM3}
                onChange={(e) => setPoolVolumeM3(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">กระสอบละ (kg)</Label>
              <Input
                className="h-12 rounded-xl text-lg"
                inputMode="decimal"
                type="number"
                value={saltPerBagKg}
                onChange={(e) => setSaltPerBagKg(e.target.value)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
