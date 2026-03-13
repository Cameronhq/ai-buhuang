export function getUserInviteCode(userId: string): string {
  return userId.replace(/-/g, '').slice(0, 8).toLowerCase()
}

export function getInviteUrl(userId: string): string {
  return `${process.env.NEXT_PUBLIC_SITE_URL}/?ref=${getUserInviteCode(userId)}`
}
