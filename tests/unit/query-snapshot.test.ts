import { describe, expect, it } from 'vitest'

import { getMatchingResult } from
  '~/utils/query-snapshot'

describe('Query snapshot', () => {
  const snapshot = {
    identity: 'products:search:shirt',

    result: {
      items: [
        { id: 1, name: 'T-Shirt' },
      ],
    },
  }

  it('允许使用匹配当前条件的数据', () => {
    expect(
      getMatchingResult(
        snapshot,
        'products:search:shirt',
      ),
    ).toEqual(snapshot.result)
  })

  it('拒绝其他搜索条件的数据', () => {
    expect(
      getMatchingResult(
        snapshot,
        'products:search:shoes',
      ),
    ).toBeUndefined()
  })

  it('没有查询结果时返回 undefined', () => {
    expect(
      getMatchingResult(
        undefined,
        'products:search:shirt',
      ),
    ).toBeUndefined()
  })

  it('正确保留匹配身份的空列表', () => {
    expect(
      getMatchingResult(
        {
          identity: 'search:empty',
          result: [],
        },
        'search:empty',
      ),
    ).toEqual([])
  })
})