import { z } from 'zod'

const dataUrlRegex = /^data:image\/(png|jpeg|jpg|gif|webp);base64,[A-Za-z0-9+/=]+$/

export interface AckResponse {
  ok: boolean
  msg: string
  username?: string
}

export const loginSchema = z.object({
  username: z.string().min(1).max(500),
})

export const chatSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), content: z.string().min(1).max(5000) }),
  z.object({ type: z.literal('image'), content: z.string().min(1).max(5_000_000).refine(
    val => dataUrlRegex.test(val),
    '不是有效的图片数据',
  ) }),
])



