import { createHash } from 'node:crypto'

/**
 * 根据响应内容生成弱 ETag。
 */
export function createWeakETag(body: string): string {
  const hash = createHash('sha256')
    .update(body)
    .digest('hex')

  return `W/"${hash}"`
}

/**
 * 判断 GET 请求中的 If-None-Match
 * 是否匹配当前已经存在的资源。
 */
export function matchesIfNoneMatch(
  header: string | undefined,
  etag: string,
): boolean {
  if (!header) {
    return false
  }

  if (header.trim() === '*') {
    return true
  }

  const normalize = (value: string) =>
    value.replace(/^W\//, '')

  const tags = header.match(
    /(?:W\/)?"[^"]*"/g,
  ) ?? []

  return tags.some(
    tag => normalize(tag) === normalize(etag),
  )
}