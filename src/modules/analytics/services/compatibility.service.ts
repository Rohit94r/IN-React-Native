import { User } from "@prisma/client";
import { haversineKm } from "../../../lib/geo";
import { prisma } from "../../../lib/prisma";

export class CompatibilityService {
  calculate(user: User, target: User) {
    const shared = target.interests.filter((interest) => user.interests.includes(interest)).length;
    const interestScore = Math.min(shared / Math.max(user.interests.length, 1), 1) * 30;
    const locationScore =
      user.latitude && user.longitude && target.latitude && target.longitude
        ? Math.max(0, 1 - haversineKm(user as any, target as any) / 100) * 20
        : 0;
    const ageScore = user.age && target.age ? Math.max(0, 1 - Math.abs(user.age - target.age) / 20) * 15 : 0;
    const goalOverlap = target.goals.filter((goal) => user.goals.includes(goal)).length;
    const goalScore = Math.min(goalOverlap / Math.max(user.goals.length, 1), 1) * 20;
    const activeHours = target.lastSeenAt ? (Date.now() - target.lastSeenAt.getTime()) / 36e5 : 9999;
    const activityScore = (activeHours < 24 ? 1 : activeHours < 72 ? 0.6 : 0.2) * 15;
    return {
      score: interestScore + locationScore + ageScore + goalScore + activityScore,
      breakdown: { interests: interestScore, location: locationScore, age: ageScore, goals: goalScore, activity: activityScore }
    };
  }

  async calculateAndStore(userId: string, targetId: string) {
    const [user, target] = await Promise.all([prisma.user.findUnique({ where: { id: userId } }), prisma.user.findUnique({ where: { id: targetId } })]);
    if (!user || !target) return null;
    const result = this.calculate(user, target);
    return prisma.compatibilityScore.upsert({
      where: { userId_targetId: { userId, targetId } },
      update: result,
      create: { userId, targetId, ...result }
    });
  }
}
