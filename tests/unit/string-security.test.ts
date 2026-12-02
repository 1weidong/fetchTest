import { describe, expect, it } from 'vitest'
import { hasAsciiControlChars } from '~/utils/string-security'

describe('hasAsciiControlChars', () => {
  it('允许正常字符串', () => {
    expect(hasAsciiControlChars('/account/orders')).toBe(false)
  })

  it('允许中文字符串', () => {
    expect(hasAsciiControlChars('商品列表')).toBe(false)
  })

  it('允许空字符串', () => {
    expect(hasAsciiControlChars('')).toBe(false)
  })

  it('拒绝所有 C0 控制字符', () => {
    for (let code = 0; code <= 31; code++) {
      expect(
        hasAsciiControlChars(String.fromCharCode(code)),
      ).toBe(true)
    }
  })

  it('拒绝 DEL 控制字符', () => {
    expect(
      hasAsciiControlChars(String.fromCharCode(127)),
    ).toBe(true)
  })

  it('检测路径中的控制字符', () => {
    expect(
      hasAsciiControlChars('/account\n/orders'),
    ).toBe(true)
  })
})