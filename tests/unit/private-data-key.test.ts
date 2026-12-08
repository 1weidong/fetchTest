import { describe, expect, it } from 'vitest'

import {
  createPrivateDataKey,
  isPrivateDataKey,
} from '~/utils/private-data-key'

describe('Private data keys', () => {
  it('生成完整的私有数据 Key', () => {
    expect(
      createPrivateDataKey(
        'main',
        1,
        'orders:list:1',
      ),
    ).toBe(
      'api:main:private:1:orders:list:1',
    )
  })

  it('不同会话使用不同 Key', () => {
    expect(
      createPrivateDataKey(
        'main',
        1,
        'account:profile',
      ),
    ).not.toBe(
      createPrivateDataKey(
        'main',
        2,
        'account:profile',
      ),
    )
  })

  it('能够识别私有查询', () => {
    expect(
      isPrivateDataKey(
        'api:main:private:1:account:profile',
      ),
    ).toBe(true)
  })

  it('不会将公共商品查询识别为私有查询', () => {
    expect(
      isPrivateDataKey(
        'api:catalog:products:detail:1',
      ),
    ).toBe(false)
  })
})