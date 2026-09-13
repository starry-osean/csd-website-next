import { randomInt } from 'node:crypto'
import nodemailer from 'nodemailer'

export interface VerificationCode {
  code: string
  expiresAt: number
  lastSentAt: number
}

export const verificationCodes = new Map<string, VerificationCode>()
export const CODE_EXPIRE_MS = 10 * 60 * 1000
export const SEND_INTERVAL_MS = 60 * 1000

export function normalizeEmail(email: unknown) {
  return typeof email === 'string' ? email.trim().toLowerCase() : ''
}

export async function sendVerificationCode(email: string, runtimeConfig: ReturnType<typeof useRuntimeConfig>) {
  const code = String(randomInt(100000, 1000000))
  const transporter = nodemailer.createTransport({
    host: runtimeConfig.smtpHost,
    port: Number(runtimeConfig.smtpPort || 465),
    secure: String(runtimeConfig.smtpPort || 465) === '465',
    auth: {
      user: runtimeConfig.smtpUser,
      pass: runtimeConfig.smtpPassword,
    },
  })

  await transporter.sendMail({
    from: runtimeConfig.smtpFrom || runtimeConfig.smtpUser,
    to: email,
    subject: '软件部报名邮箱验证码',
    text: `你的报名验证码是 ${code}，10 分钟内有效。如非本人操作请忽略此邮件。`,
  })

  verificationCodes.set(email, {
    code,
    expiresAt: Date.now() + CODE_EXPIRE_MS,
    lastSentAt: Date.now(),
  })
}
