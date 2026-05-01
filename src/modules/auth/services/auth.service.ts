import { verifyFirebaseToken } from "../../../lib/firebase";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../../../lib/jwt";
import { AppError } from "../../../lib/errors";
import { AuthRepository } from "../repositories/auth.repository";

export class AuthService {
  constructor(private repo = new AuthRepository()) {}

  async firebaseLogin(idToken: string, fcmToken?: string, platform?: string) {
    const decoded = await verifyFirebaseToken(idToken);
    const user = await this.repo.upsertFirebaseUser({
      firebaseUid: decoded.uid,
      email: decoded.email,
      phone: decoded.phone_number,
      name: decoded.name
    });
    await this.repo.upsertDevice(user.id, fcmToken, platform);
    return this.issueTokens(user.id, user.role);
  }

  async refresh(refreshToken: string) {
    try {
      const payload = verifyRefreshToken(refreshToken);
      const user = await this.repo.findUser(payload.sub);
      if (!user || user.isBanned) throw new AppError(401, "User unavailable", "UNAUTHENTICATED");
      return this.issueTokens(user.id, user.role);
    } catch {
      throw new AppError(401, "Invalid refresh token", "UNAUTHENTICATED");
    }
  }

  private issueTokens(id: string, role: "USER" | "ADMIN") {
    return {
      accessToken: signAccessToken({ sub: id, role }),
      refreshToken: signRefreshToken({ sub: id, role }),
      user: { id, role }
    };
  }
}
