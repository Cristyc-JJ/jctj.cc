export interface BrandLinkLike {
  registerUrl: string
  registerUrls?: string[]
}

export function pickRegisterUrl(brand: BrandLinkLike): string {
  const pool =
    brand.registerUrls && brand.registerUrls.length > 0 ? brand.registerUrls : [brand.registerUrl]
  return pool[Math.floor(Math.random() * pool.length)]
}

export function randomizeLinkTarget(brand: BrandLinkLike, event: MouseEvent): void {
  const el = event.currentTarget as HTMLAnchorElement | null
  if (!el) return
  el.href = pickRegisterUrl(brand)
}
