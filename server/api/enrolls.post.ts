import { normalizeEmail, verificationCodes } from '../utils/emailCode'

const enrollsPost = defineEventHandler(async (event) => {
  const runtimeConfig = useRuntimeConfig()
  const { apiBase, apiToken } = runtimeConfig
  const body = await readBody<{
    data: any
    emailCode: string
  }>(event)

  const email = normalizeEmail(body?.data?.email)
  const savedCode = verificationCodes.get(email)
  if (
    !body?.emailCode ||
    !savedCode ||
    savedCode.code !== body.emailCode.trim() ||
    savedCode.expiresAt < Date.now()
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'QQ 邮箱验证码错误或已过期',
    })
  }


  const data = {
    ...body.data,
    grade: String(body.data.grade),
  }

  verificationCodes.delete(email)

  return await $fetch<unknown>(`${apiBase}/api/enrolls`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiToken}`,
    },
    body: {
      data: data,
    },
  })
})

export default enrollsPost
