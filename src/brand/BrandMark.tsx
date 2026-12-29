import { BRAND_LOGO } from './config'

/** Takes the same props as the author's SinkLogo, so it can stand in for it. */
export function BrandMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <img
      src={BRAND_LOGO}
      alt=""
      width={size}
      height={size}
      className={className ? `shrink-0 ${className}` : 'shrink-0'}
    />
  )
}
