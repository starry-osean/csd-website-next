import {
  SEND_INTERVAL_MS,
  normalizeEmail,
  sendVerificationCode,
  verificationCodes,
} from '../utils/emailCode'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email?: string }>(event)
  const email = normalizeEmail(body?.email)

  if (!/^[^\s@]+@qq\.com$/i.test(email)) {
    throw createError({ statusCode: 400, statusMessage: '请输入有效的 QQ 邮箱' })
  }

  const previous = verificationCodes.get(email)
  if (previous && Date.now() - previous.lastSentAt < SEND_INTERVAL_MS) {
    throw createError({ statusCode: 429, statusMessage: '验证码发送过于频繁，请稍后再试' })
  }

  try {
    await sendVerificationCode(email, useRuntimeConfig())
  } catch (error) {
    console.error('[send-email-code]', error)
    throw createError({ statusCode: 500, statusMessage: '验证码发送失败，请稍后重试' })
  }

  return { success: true }
})
