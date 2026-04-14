import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Waves } from "lucide-react";

import { useSaltCalculator } from "./hooks/useSaltCalculator";
import "./App.css";

const STORAGE_KEY = "pool-salt-calculator";

const DEFAULTS = {
  targetSalinity: "4.0",
  currentSalinity: "",
  poolVolumeM3: "133",
  saltPerBagKg: "25",
};

const POOL_PRESETS = [
  { label: "เล็ก", volume: "50" },
  { label: "กลาง", volume: "100" },
  { label: "ใหญ่", volume: "200" },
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

  const [targetSalinity, setTargetSalinity] = useState(
    initialState?.targetSalinity ?? DEFAULTS.targetSalinity,
  );
  const [currentSalinity, setCurrentSalinity] = useState(
    initialState?.currentSalinity ?? DEFAULTS.currentSalinity,
  );
  const [poolVolumeM3, setPoolVolumeM3] = useState(
    initialState?.poolVolumeM3 ?? DEFAULTS.poolVolumeM3,
  );
  const [saltPerBagKg, setSaltPerBagKg] = useState(
    initialState?.saltPerBagKg ?? DEFAULTS.saltPerBagKg,
  );

  // Quick Mode auto config
  const effectiveTarget = mode === "quick" ? "4.0" : targetSalinity;
  const effectiveBag = mode === "quick" ? "25" : saltPerBagKg;

  const result = useSaltCalculator({
    targetSalinity: effectiveTarget,
    currentSalinity,
    poolVolumeM3,
    saltPerBagKg: effectiveBag,
    unit: "ppt",
  });

  // 💾 save
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          targetSalinity,
          currentSalinity,
          poolVolumeM3,
          saltPerBagKg,
        }),
      );
    } catch {}
  }, [targetSalinity, currentSalinity, poolVolumeM3, saltPerBagKg]);

  // 🧠 status
  const current = Number(currentSalinity);
  const poolStatus = (() => {
    if (!currentSalinity || !Number.isFinite(current)) return "unknown";
    if (current <= 2.8) return "low";
    if (current < 3.5) return "warning";
    if (current <= 5) return "normal";
    return "high";
  })();

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCurrentSalinity("");
    setPoolVolumeM3(DEFAULTS.poolVolumeM3);
    setTargetSalinity(DEFAULTS.targetSalinity);
    setSaltPerBagKg(DEFAULTS.saltPerBagKg);
  };

  return (
    // <div
    //   className="min-h-screen bg-linear-to-b from-blue-500 to-slate-100 px-3 flex flex-col justify-center"
    //   style={{
    //     paddingTop: "env(safe-area-inset-top)",
    //     paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)",
    //   }}
    // >
    <div
      className="min-h-screen bg-linear-to-b from-blue-400 to-slate-100 px-3 flex flex-col justify-center"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "calc(env(safe-area-inset-bottom) + 24px)",
      }}
    >
      {/* Header */}
      <div className="mb-4 mt-2 rounded-3xl border border-blue-100 bg-white p-5 shadow-lg shadow-blue-100/50">
        <div className="flex items-center justify-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-xl">
            <Waves />
          </div>
          <div>
            <h1 className="text-center text-base sm:text-lg font-bold text-slate-800">
              โปรแกรมคำนวณการเติมเกลือสระว่ายน้ำ
            </h1>
            <p className="mt-0.5 text-center text-xs text-slate-500">
              คำนวณแม่นยำ ใช้งานง่าย รู้ผลทันที
            </p>
          </div>
        </div>
      </div>
      {/* <Card className="w-full max-w-md mx-auto shadow-xl rounded-2xl"> */}
      <Card className="w-full max-w-md mx-auto shadow-xl rounded-3xl">
        {/* <CardHeader>
          <CardTitle className="text-xl">🧂 คำนวณเกลือสระ</CardTitle>
          <CardDescription>โหมดหน้างาน / โหมดละเอียด</CardDescription>
        </CardHeader> */}
        <CardHeader className="pb-2">
          <CardTitle className="text-lg sm:text-xl">คำนวณเกลือสระ</CardTitle>
          <CardDescription className="text-xs">
            โหมดหน้างาน / โหมดละเอียด
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Mode Switch */}
          <div className="flex gap-2">
            <Button
              size={"lg"}
              // className="flex-1"
              className="flex-1 h-12 text-base"
              variant={mode === "quick" ? "default" : "outline"}
              onClick={() => setMode("quick")}
            >
              ⚡ โหมดเร็ว
            </Button>
            <Button
              size={"lg"}
              // className="flex-1"
              className="flex-1 h-12 text-base"
              variant={mode === "normal" ? "default" : "outline"}
              onClick={() => setMode("normal")}
            >
              ⚙️ โหมดละเอียด
            </Button>
          </div>

          {/* Preset */}
          <div className="flex gap-2">
            {POOL_PRESETS.map((p) => (
              <Button
                size={"lg"}
                key={p.label}
                variant={poolVolumeM3 === p.volume ? "default" : "outline"}
                className={`flex-1 h-12 text-base ${
                  poolVolumeM3 === p.volume
                    ? "bg-gray-700 text-white"
                    : "bg-white"
                }`}
                onClick={() => setPoolVolumeM3(p.volume)}
              >
                {p.label}
              </Button>
            ))}
          </div>

          {/* Inputs */}
          {mode === "quick" && (
            <div className="space-y-4">
              <div className="space-y-1">
                <Label>ค่าเกลือปัจจุบัน (ppt)</Label>
                <Input
                  className="h-12 text-base"
                  inputMode="decimal"
                  placeholder="เช่น 2.8"
                  type="number"
                  value={currentSalinity}
                  onChange={(e) => setCurrentSalinity(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <Label>ปริมาตร (m³)</Label>
                <Input
                  className="h-12 text-base"
                  inputMode="decimal"
                  placeholder="เช่น 100"
                  type="number"
                  value={poolVolumeM3}
                  onChange={(e) => setPoolVolumeM3(e.target.value)}
                />
              </div>
            </div>
          )}

          {mode === "normal" && (
            <div className="grid grid-cols-2 gap-4">
              {/* row 1 */}
              <div className="space-y-1">
                <Label>ค่าเกลือปัจจุบัน (ppt)</Label>

                <Input
                  className="h-12 text-base"
                  inputMode="decimal"
                  placeholder="เช่น 2.8"
                  type="number"
                  value={currentSalinity}
                  onChange={(e) => setCurrentSalinity(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <Label>ค่าเป้าหมาย (ppt)</Label>
                <Input
                  className="h-12 text-base"
                  inputMode="decimal"
                  placeholder="เช่น 4.0"
                  type="number"
                  value={targetSalinity}
                  onChange={(e) => setTargetSalinity(e.target.value)}
                />
              </div>

              {/* row 2 */}
              <div className="space-y-1">
                <Label>ปริมาตร (m³)</Label>
                <Input
                  className="h-12 text-base"
                  inputMode="decimal"
                  placeholder="เช่น 100"
                  type="number"
                  value={poolVolumeM3}
                  onChange={(e) => setPoolVolumeM3(e.target.value)}
                />
              </div>

              <div className="space-y-1">
                <Label>น้ำหนักกระสอบ (kg)</Label>
                <Input
                  className="h-12 text-base"
                  inputMode="decimal"
                  placeholder="เช่น 25"
                  type="number"
                  value={saltPerBagKg}
                  onChange={(e) => setSaltPerBagKg(e.target.value)}
                />
              </div>
            </div>
          )}

          <Separator />

          {/* Status */}
          <div
            // className={`p-3 rounded-lg text-center text-sm font-medium ${
            className={`p-3 rounded-xl text-center text-base font-semibold ${
              poolStatus === "low"
                ? "bg-red-100 text-red-700"
                : poolStatus === "warning"
                  ? "bg-yellow-100 text-yellow-700"
                  : poolStatus === "normal"
                    ? "bg-green-100 text-green-700"
                    : poolStatus === "high"
                      ? "bg-purple-100 text-purple-700"
                      : "bg-slate-100"
            }`}
          >
            {poolStatus === "low" && "❗ ต้องเติมเกลือทันที"}
            {poolStatus === "warning" && "⚠️ เริ่มต่ำ"}
            {poolStatus === "normal" && "✅ ปกติ"}
            {poolStatus === "high" && "⚠️ สูงเกิน"}
          </div>

          {/* Result (Quick action) */}
          {result.status === "ok" && poolStatus === "low" && (
            // <div className="bg-red-50 border border-red-300 p-4 rounded-xl text-center">
            //   <p className="text-sm">เติมเลย</p>
            //   <p className="text-3xl font-bold text-red-600">
            //     {result.roundedBags} กระสอบ
            //   </p>
            //   <p className="text-sm text-slate-500">
            //     (น้ำหนักรวม {result.requiredSaltKg.toFixed(0)} kg)
            //   </p>
            // </div>
            <div className="bg-red-50 border border-red-300 p-5 rounded-2xl text-center">
              <p className="text-sm">เติมเลย</p>
              <p className="text-4xl font-bold text-red-600">
                {result.roundedBags} กระสอบ
              </p>
              <p className="text-sm text-slate-500">
                ({result.requiredSaltKg.toFixed(0)} kg)
              </p>
            </div>
          )}

          {result.status === "invalid" && (
            <p className="text-center text-red-500">{result.message}</p>
          )}

          <Button onClick={handleReset} variant="outline" className="w-full">
            รีเซ็ต
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
