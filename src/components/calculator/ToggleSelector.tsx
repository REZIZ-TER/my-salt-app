import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

interface ToggleSelectorProps {
  value: string
  onValueChange: (value: string) => void
  options: { label: string; value: string }[]
  label?: string
}

export function ToggleSelector({ value, onValueChange, options, label }: ToggleSelectorProps) {
  return (
    <div className="space-y-2">
      {label && <p className="text-xs font-medium text-slate-500 dark:text-slate-400 px-1">{label}</p>}
      <ToggleGroup
        type="single"
        value={value}
        onValueChange={(val) => val && onValueChange(val)}
        className="flex w-full gap-2"
      >
        {options.map((option) => (
          <ToggleGroupItem
            key={option.value}
            value={option.value}
            className="flex-1 h-11 rounded-xl border border-slate-200 bg-white shadow-sm data-[state=on]:bg-blue-600 data-[state=on]:text-white dark:border-slate-800 dark:bg-slate-950 dark:data-[state=on]:bg-blue-600"
          >
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}
