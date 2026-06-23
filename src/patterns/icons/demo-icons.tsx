import {
  BookOpen,
  Brain,
  CaretRight,
  Check,
  Circle,
  CircleDashed,
  File,
  MagnifyingGlass,
  X,
} from '@phosphor-icons/react'
import type { IconProps as PhosphorIconProps } from '@phosphor-icons/react'

const base = { weight: 'regular' as const }

export function DemoCaretRight(props: PhosphorIconProps) {
  return <CaretRight size={10} {...base} {...props} />
}

export function DemoCheck(props: PhosphorIconProps) {
  return <Check size={12} {...base} {...props} />
}

export function DemoX(props: PhosphorIconProps) {
  return <X size={12} {...base} {...props} />
}

export function DemoCircle(props: PhosphorIconProps) {
  return <Circle size={12} {...base} {...props} />
}

export function DemoCircleDashed(props: PhosphorIconProps) {
  return <CircleDashed size={12} {...base} {...props} />
}

export function DemoMagnifyingGlass(props: PhosphorIconProps) {
  return <MagnifyingGlass size={14} {...base} {...props} />
}

export function DemoBookOpen(props: PhosphorIconProps) {
  return <BookOpen size={14} {...base} {...props} />
}

export function DemoBrain(props: PhosphorIconProps) {
  return <Brain size={16} {...base} {...props} />
}

export function DemoFile(props: PhosphorIconProps) {
  return <File size={12} {...base} {...props} />
}
