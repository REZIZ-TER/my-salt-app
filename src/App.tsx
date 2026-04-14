import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";

import { useSaltCalculator } from "./hooks/useSaltCalculator";
import { Header } from "./components/calculator/Header";
import { CalculatorInputs } from "./components/calculator/CalculatorInputs";
import { ToggleSelector } from "./components/calculator/ToggleSelector";
import { ResultCard } from "./components/calculator/ResultCard";
import "./App.css";

const STORAGE_KEY = "pool-salt-calculator";

const DEFAULTS = {
  targetSalinity: "4.0",
  currentSalinity: "",
  poolVolumeM3: "133",
  saltPerBagKg: "25",
};

const POOL_PRESETS = [
  { label: "เล็ก (50m³)", value: "50" },
  { label: "กลาง (100m³)", value: "100" },
  { label: "ใหญ่ (200m³)", value: "200" },
];

const MODE_OPTIONS = [
  { label: "⚡ ด่วน", value: "quick" },
  { label: "⚙️ ละเอียด", value: "normal" },
];

type Mode = "normal" | "quick";

export default function App() {
  const [mode, setMode] = useState<Mode>("quick");

  const [initialState] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    } catch {
      return null;
    }
  });

  const [targetSalinity, setTargetSalinity] = useState(initialState?.targetSalinity ?? DEFAULTS.targetSalinity);
  const [currentSalinity, setCurrentSalinity] = useState(initialState?.currentSalinity ?? DEFAULTS.currentSalinity);
  const [poolVolumeM3, setPoolVolumeM3] = useState(initialState?.poolVolumeM3 ?? DEFAULTS.poolVolumeM3);
  const [saltPerBagKg, setSaltPerBagKg] = useState(initialState?.saltPerBagKg ?? DEFAULTS.saltPerBagKg);

  const effectiveTarget = mode === "quick" ? "4.0" : targetSalinity;
  const effectiveBag = mode === "quick" ? "25" : saltPerBagKg;

  const result = useSaltCalculator({
    targetSalinity: effectiveTarget,
    currentSalinity,
    poolVolumeM3,
    saltPerBagKg: effectiveBag,
    unit: "ppt",
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ targetSalinity, currentSalinity, poolVolumeM3, saltPerBagKg }),
      );
    } catch {}
  }, [targetSalinity, currentSalinity, poolVolumeM3, saltPerBagKg]);

  const current = Number(currentSalinity);
  const poolStatus = (() => {
    if (!currentSalinity || !Number.isFinite(current)) return "unknown";
    if (current <= 2.8) return "low";
    if (current < 3.5) return "warning";
    if (current <= 5) return "normal";
    return "high";
  })() as any;

  const handleReset = () => {
    setCurrentSalinity("");
    setPoolVolumeM3(DEFAULTS.poolVolumeM3);
    setTargetSalinity(DEFAULTS.targetSalinity);
    setSaltPerBagKg(DEFAULTS.saltPerBagKg);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div
      className="min-h-screen bg-linear-to-b from-blue-400 to-slate-100 p-4 dark:from-slate-950 dark:to-slate-900 sm:p-6 lg:p-8"
      style={{
        paddingTop: "calc(env(safe-area-inset-top) + 1rem)",
        paddingBottom: "calc(env(safe-area-inset-bottom) + 2rem)",
      }}
    >
      <div className="mx-auto max-w-lg">
        <Header />

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="overflow-hidden rounded-3xl border-none shadow-2xl dark:bg-slate-900/50 dark:backdrop-blur-xl">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl font-bold"> Salt Calculator</CardTitle>
              <CardDescription>วิเคราะห์ปริมาณเกลือที่เหมาะสมสำหรับสระของคุณ</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <ToggleSelector
                label="โหมดการคำนวณ"
                value={mode}
                onValueChange={(val) => setMode(val as Mode)}
                options={MODE_OPTIONS}
              />

              <ToggleSelector
                label="ขนาดสระแนะนำ"
                value={poolVolumeM3}
                onValueChange={setPoolVolumeM3}
                options={POOL_PRESETS}
              />

              <Separator className="opacity-50" />

              <CalculatorInputs
                mode={mode}
                currentSalinity={currentSalinity}
                setCurrentSalinity={setCurrentSalinity}
                poolVolumeM3={poolVolumeM3}
                setPoolVolumeM3={setPoolVolumeM3}
                targetSalinity={targetSalinity}
                setTargetSalinity={setTargetSalinity}
                saltPerBagKg={saltPerBagKg}
                setSaltPerBagKg={setSaltPerBagKg}
              />

              <div
                className={`flex items-center justify-center gap-2 rounded-2xl p-4 text-sm font-bold transition-all ${
                  poolStatus === "low"
                    ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    : poolStatus === "warning"
                    ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                    : poolStatus === "normal"
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                    : poolStatus === "high"
                    ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                    : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                }`}
              >
                {poolStatus === "low" && "❗ สถานะ: ต่ำเกินไป (ต้องเติมด่วน)"}
                {poolStatus === "warning" && "⚠️ สถานะ: เริ่มต่ำ"}
                {poolStatus === "normal" && "✅ สถานะ: ปกติ"}
                {poolStatus === "high" && "⚠️ สถานะ: สูงเกินไป"}
                {poolStatus === "unknown" && "กรุณาใส่ค่าเกลือปัจจุบัน"}
              </div>

              <ResultCard result={result} poolStatus={poolStatus} />

              {result.status === "invalid" && (
                <motion.p 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }}
                  className="rounded-xl bg-red-50 p-3 text-center text-xs font-medium text-red-600 dark:bg-red-900/20 dark:text-red-400"
                >
                  {result.message}
                </motion.p>
              )}

              <Button
                variant="ghost"
                onClick={handleReset}
                className="w-full rounded-xl text-slate-400 hover:text-red-500 dark:hover:text-red-400"
              >
                ล้างข้อมูลทั้งหมด
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <footer className="mt-8 text-center text-[10px] text-slate-400 dark:text-slate-600">
          <p>© 2024 Pool Salt Calculator. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
