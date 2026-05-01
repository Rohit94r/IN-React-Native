import { KycStatus } from "@prisma/client";
import { AppError, notFound } from "../../../lib/errors";
import { calculateAge } from "../../../lib/geo";
import { cacheDel } from "../../../lib/redis";
import { UserRepository } from "../repositories/user.repository";

export class UserService {
  constructor(private repo = new UserRepository()) {}

  async me(userId: string) {
    const user = await this.repo.findById(userId);
    if (!user) throw notFound("User");
    return user;
  }

  async updateMe(userId: string, data: any) {
    const age = data.dob ? calculateAge(new Date(data.dob)) : undefined;
    if (age !== undefined && age < 18) throw new AppError(400, "User must be 18 or older", "UNDERAGE");
    const updated = await this.repo.update(userId, { ...data, age });
    return this.refreshProfileFlags(updated.id);
  }

  async updateLocation(userId: string, data: any) {
    await cacheDel(`discovery:${userId}:*`);
    return this.repo.update(userId, data);
  }

  async updateInterests(userId: string, interests: string[]) {
    const updated = await this.repo.update(userId, { interests });
    return this.refreshProfileFlags(updated.id);
  }

  async refreshProfileFlags(userId: string) {
    const user = await this.repo.findById(userId);
    if (!user) throw notFound("User");
    const photoCount = await this.repo.countPhotos(userId);
    const isProfileComplete = Boolean(user.name && user.dob && photoCount > 0 && user.interests.length > 0);
    const isDiscoverable = isProfileComplete && user.kycStatus === KycStatus.APPROVED && !user.isBanned;
    return this.repo.update(userId, { isProfileComplete, isDiscoverable });
  }
}
