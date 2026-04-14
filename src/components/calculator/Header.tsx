import { Waves } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"

export function Header() {
  return (
    <div className="mb-6 flex items-center justify-between gap-4 rounded-3xl border border-blue-100 bg-white p-4 shadow-lg shadow-blue-100/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none sm:p-5">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-2xl bg-blue-500 text-white shadow-md shadow-blue-200 dark:shadow-none">
          <Waves className="size-6" />
        </div>
        <div>
          <h1 className="text-base font-bold text-slate-900 dark:text-slate-100 sm:text-lg">
            Pool Salt Calculator
          </h1>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 sm:text-xs">
            คำนวณแม่นยำ ใช้งานง่าย รู้ผลทันที
          </p>
        </div>
      </div>
      <ModeToggle />
    </div>
  )
}
