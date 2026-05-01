import { Prisma } from "@prisma/client";
import { AppError, notFound } from "../../../lib/errors";
import { pagination } from "../../../lib/pagination";
import { cacheGet, cacheSet } from "../../../lib/redis";
import { DiscoveryRepository } from "../repositories/discovery.repository";
import { RankingService } from "./ranking.service";

export class DiscoveryService {
  constructor(private repo = new DiscoveryRepository(), private ranking = new RankingService()) {}

  async discover(userId: string, query: any) {
    const { page, limit, skip } = pagination(query);
    const cacheKey = `discovery:${userId}:${JSON.stringify(query)}`;
    const cached = await cacheGet(cacheKey);
    if (cached) return cached;
    const viewer = await this.repo.viewer(userId);
    if (!viewer) throw notFound("User");
    if (!viewer.isProfileComplete) throw new AppError(403, "Complete profile before discovery", "PROFILE_INCOMPLETE");
    if (viewer.kycStatus !== "APPROVED") throw new AppError(403, "KYC approval required", "KYC_REQUIRED");
    const swipedIds = await this.repo.swipedIds(userId);
    const where: Prisma.UserWhereInput = {
      id: { notIn: [userId, ...swipedIds] },
      isDiscoverable: true,
      kycStatus: "APPROVED",
      isBanned: false,
      age: { gte: query.minAge, lte: query.maxAge },
      gender: query.gender,
      interests: query.interests ? { hasSome: String(query.interests).split(",") } : undefined,
      lastSeenAt: query.activeOnly ? { gte: new Date(Date.now() - 72 * 36e5) } : undefined
    };
    const raw = await this.repo.candidates(where, skip, limit * 3);
    const ranked = raw
      .filter((candidate) => this.ranking.distanceOk(viewer, candidate, query.distanceKm))
      .map((candidate) => ({ ...candidate, rankScore: this.ranking.score(viewer, candidate) }))
      .sort((a, b) => b.rankScore - a.rankScore)
      .slice(0, limit);
    const response = { page, limit, data: ranked };
    await cacheSet(cacheKey, response, 60);
    return response;
  }
}
