import otpGenerator from "otp-generator";
import { cacheSet, cacheGet, cacheDel } from "../config/redis";
import { OTP_EXPIRY_MINUTES } from "../config/constants";

const OTP_PREFIX = "otp:";

export const generateOtp = async (identifier: string): Promise<string> => {
  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });

  await cacheSet(`${OTP_PREFIX}${identifier}`, otp, OTP_EXPIRY_MINUTES * 60);
  return otp;
};

export const verifyOtp = async (identifier: string, otp: string): Promise<boolean> => {
  const storedOtp = await cacheGet(`${OTP_PREFIX}${identifier}`);

  if (!storedOtp) {
    return false;
  }

  if (storedOtp !== otp) {
    return false;
  }

  await cacheDel(`${OTP_PREFIX}${identifier}`);
  return true;
};
