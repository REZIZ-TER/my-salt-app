import { useMemo } from "react";

/* =========================
   Types
========================= */

export type Unit = "ppt" | "ppm";

export type CalculationResult =
  | { status: "empty" }
  | { status: "invalid"; message: string }
  | { status: "no-add" }
  | {
      status: "ok";
      requiredSaltKg: number;
      exactBags: number;
      roundedBags: number;
    };

type Inputs = {
  targetSalinity: string;
  currentSalinity: string;
  poolVolumeM3: string;
  saltPerBagKg: string;
  unit: Unit;
};

/* =========================
   Helpers (Pure Functions)
========================= */

const parseNumber = (value: string): number | null => {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

// normalize → ppt (internal unit)
const normalizeToPpt = (value: number, unit: Unit) => {
  return unit === "ppm" ? value / 1000 : value;
};

const validate = (
  target: number,
  current: number,
  volume: number,
  bagKg: number,
): string | null => {
  if (target < 0 || current < 0) {
    return "ค่าเกลือต้องไม่ติดลบ";
  }

  if (volume <= 0) {
    return "ปริมาตรสระต้องมากกว่า 0";
  }

  if (bagKg <= 0) {
    return "น้ำหนักต่อกระสอบต้องมากกว่า 0";
  }

  return null;
};

/*
  สูตร (เขียนให้อ่านเป็น logic จริง):

  deltaSalinity (ppt) =
    ความต่างของความเค็ม (kg เกลือต่อ 1000 kg น้ำ)

  น้ำ 1 m³ ≈ 1000 kg

  → requiredSaltKg =
      deltaSalinity * poolVolumeM3

  → numberOfBags =
      requiredSaltKg / saltPerBagKg
*/
const computeSaltRequirement = (
  targetPpt: number,
  currentPpt: number,
  poolVolumeM3: number,
  saltPerBagKg: number,
) => {
  const deltaSalinity = targetPpt - currentPpt;

  const requiredSaltKg = deltaSalinity * poolVolumeM3;

  const exactBags = requiredSaltKg / saltPerBagKg;

  return {
    requiredSaltKg,
    exactBags,
    roundedBags: Math.ceil(exactBags),
  };
};

/* =========================
   Hook
========================= */

export const useSaltCalculator = ({
  targetSalinity,
  currentSalinity,
  poolVolumeM3,
  saltPerBagKg,
  unit,
}: Inputs): CalculationResult => {
  return useMemo(() => {
    const targetRaw = parseNumber(targetSalinity);
    const currentRaw = parseNumber(currentSalinity);
    const volumeRaw = parseNumber(poolVolumeM3);
    const bagRaw = parseNumber(saltPerBagKg);

    if (
      targetRaw === null ||
      currentRaw === null ||
      volumeRaw === null ||
      bagRaw === null
    ) {
      return { status: "empty" };
    }

    const targetPpt = normalizeToPpt(targetRaw, unit);
    const currentPpt = normalizeToPpt(currentRaw, unit);

    const error = validate(targetPpt, currentPpt, volumeRaw, bagRaw);
    if (error) {
      return { status: "invalid", message: error };
    }

    if (targetPpt <= currentPpt) {
      return { status: "no-add" };
    }

    const result = computeSaltRequirement(
      targetPpt,
      currentPpt,
      volumeRaw,
      bagRaw,
    );

    return {
      status: "ok",
      ...result,
    };
  }, [targetSalinity, currentSalinity, poolVolumeM3, saltPerBagKg, unit]);
};
