export async function sendOTPService(phone: string): Promise<void> {
  await new Promise<void>((resolve) => setTimeout(resolve, 800));
  console.info(`[OTP Mock] OTP sent to ${phone}: 123456`);
}

export async function verifyOTPService(otp: string): Promise<boolean> {
  await new Promise<void>((resolve) => setTimeout(resolve, 600));
  return otp.length === 6 && otp !== '000000';
}
