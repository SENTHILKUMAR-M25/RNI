import jwt from "jsonwebtoken";
import { JWT_SECRET, JWT_REFRESH_SECRET, JWT_EXPIRES_IN, JWT_REFRESH_EXPIRES_IN } from "../config/constants";
import { JwtPayload } from "../types";
import { cacheSet, cacheGet, cacheDel } from "../config/redis";

const REFRESH_TOKEN_PREFIX = "refresh_token:";

export const generateTokens = async (payload: JwtPayload): Promise<{ accessToken: string; refreshToken: string }> => {
  const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: JWT_REFRESH_EXPIRES_IN });

  await cacheSet(`${REFRESH_TOKEN_PREFIX}${payload.userId}`, refreshToken, 7 * 24 * 60 * 60);

  return { accessToken, refreshToken };
};

export const verifyRefreshToken = async (token: string): Promise<JwtPayload | null> => {
  try {
    const decoded = jwt.verify(token, JWT_REFRESH_SECRET) as JwtPayload;
    const storedToken = await cacheGet(`${REFRESH_TOKEN_PREFIX}${decoded.userId}`);

    if (storedToken !== token) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
};

export const revokeRefreshToken = async (userId: string): Promise<void> => {
  await cacheDel(`${REFRESH_TOKEN_PREFIX}${userId}`);
};

export const revokeAllRefreshTokens = async (userId: string): Promise<void> => {
  await cacheDel(`${REFRESH_TOKEN_PREFIX}${userId}`);
};
