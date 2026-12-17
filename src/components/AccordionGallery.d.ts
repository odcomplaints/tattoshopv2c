import type { ComponentType } from 'react'

export type AccordionGalleryItem = {
  image: string
  label?: string
  alt?: string
  link?: string
  zoom?: number
  offsetY?: number
  mono?: boolean
}

export type AccordionGalleryProps = {
  items?: AccordionGalleryItem[]
  defaultIndex?: number
  accentColor?: string
  overlayColor?: string
  textColor?: string
  height?: number
  gap?: number
  radius?: number
  expandRatio?: number
  mobileExpandRatio?: number
  mobileGap?: number
  mobileRadius?: number
  mobileHeight?: number
  orientation?: 'horizontal' | 'vertical'
  duration?: number
  ease?: string
  parallax?: number
  tilt?: number
  stagger?: number
  trigger?: 'hover' | 'click'
  expandOnClick?: boolean
  showLabels?: boolean
  grayscale?: boolean
  className?: string
}

declare const AccordionGallery: ComponentType<AccordionGalleryProps>

export default AccordionGallery
