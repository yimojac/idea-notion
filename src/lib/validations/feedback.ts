import { z } from 'zod'

export const feedbackSchema = z.object({
  content: z
    .string()
    .min(10, '최소 10자 이상 작성해주세요')
    .max(500, '최대 500자까지 작성 가능합니다'),
  authorName: z
    .string()
    .max(30, '이름은 30자 이하여야 합니다')
    .optional()
    .or(z.literal('')),
})

export type FeedbackFormData = z.infer<typeof feedbackSchema>
