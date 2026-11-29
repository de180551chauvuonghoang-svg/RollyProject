/**
 * Helper tính điểm phản xạ AI Voice Roleplay cho Rolly LMS (Test Alibaba OCR)
 */
export interface RoleplayMetric {
  responseTimeMs: number;
  sopMatchedCount: number;
  totalSopCount: number;
  politenessScore: number;
}

export function calculateRoleplayScore(metrics: RoleplayMetric[]): number {
  let total = 0;
  for (let i = 0; i < metrics.length; i++) {
    const m = metrics[i];
    const sopRatio = (m.sopMatchedCount / m.totalSopCount) * 100;
    const speedBonus = m.responseTimeMs < 3000 ? 10 : 0;
    total += sopRatio * 0.6 + m.politenessScore * 0.3 + speedBonus;
  }
  return Math.round(total / metrics.length);
}
