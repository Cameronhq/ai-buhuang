import type { ContentPart } from './build-messages'

export function buildFileMessage(
  fileUrl: string,
  fileName: string,
): ContentPart {
  return {
    type: 'image',
    image: fileUrl,
  }
}
