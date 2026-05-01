import { User } from "@prisma/client";
import { haversineKm } from "../../../lib/geo";

export class RankingService {
  score(viewer: User, target: User & { media: unknown[] }) {
    const completeness = Number(target.isProfileComplete) * 25 + Math.min(target.media.length, 5) * 3;
    const boosted = target.isBoosted ? 20 : 0;
    const ageHours = (Date.now() - target.createdAt.getTime()) / 36e5;
    const newUser = ageHours < 168 ? 10 : 0;
    const activeHours = target.lastSeenAt ? (Date.now() - target.lastSeenAt.getTime()) / 36e5 : 9999;
    const active = activeHours < 24 ? 20 : activeHours < 72 ? 10 : 0;
    const sharedInterests = target.interests.filter((interest) => viewer.interests.includes(interest)).length * 4;
    return completeness + boosted + newUser + active + sharedInterests;
  }

  distanceOk(viewer: User, target: User, maxKm?: number) {
    if (!maxKm || !viewer.latitude || !viewer.longitude || !target.latitude || !target.longitude) return true;
    return haversineKm({ latitude: viewer.latitude, longitude: viewer.longitude }, { latitude: target.latitude, longitude: target.longitude }) <= maxKm;
  }
}
