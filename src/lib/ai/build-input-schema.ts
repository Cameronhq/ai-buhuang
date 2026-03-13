import { z, type ZodType } from 'zod'
import type { InputField } from '@/types'

export function buildInputSchema(
  fields: InputField[],
): z.ZodObject<Record<string, ZodType>> {
  const shape: Record<string, ZodType> = {}

  for (const field of fields) {
    let schema: ZodType

    switch (field.type) {
      case 'file':
        schema = z.string().min(1)
        break
      case 'select':
        if (field.options && field.options.length >= 2) {
          const [first, second, ...rest] = field.options
          schema = z.enum([first, second, ...rest])
        } else {
          schema = z.string().min(1)
        }
        break
      case 'text':
      case 'textarea': {
        const maxLen = field.type === 'textarea' ? 5000 : 500
        schema = z.string().max(maxLen)
        if (field.required) schema = (schema as z.ZodString).min(1)
        break
      }
    }

    shape[field.key] = field.required ? schema : schema.optional()
  }

  return z.object(shape)
}
