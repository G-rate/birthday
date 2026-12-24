import { personal } from '../config/personal'
import { en } from './en'
import type { Dictionary } from './types'

export type { Dictionary }

export const dict: Dictionary = en

export function fill(template: string, extra?: Record<string, string>) {
  const vars: Record<string, string> = {
    senderName: personal.senderName,
    receiverName: personal.receiverName,
    receiverNickname: personal.receiverNickname,
    receiverFullName: personal.receiverFullName,
    ...extra,
  }
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '')
}
