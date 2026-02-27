import { Plan } from "@prisma/client";

export const planLimits: Record<Plan, { documents: number; requests: number; premiumFeatures: boolean }> = {
  FREE: { documents: 10, requests: 40, premiumFeatures: false },
  PREMIUM: { documents: 200, requests: 1500, premiumFeatures: true }
};
