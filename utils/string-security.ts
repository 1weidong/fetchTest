/**
 * 检测字符串是否包含 ASCII 控制字符。
 *
 * U+0000 - U+001F：C0 控制字符
 * U+007F：DEL 控制字符
 */
export function hasAsciiControlChars(value: string): boolean {
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i)

    if (code <= 0x1F || code === 0x7F) {
      return true
    }
  }

  return false
}