import { readonly } from 'vue'

import { isPrivateDataKey } from '~/utils/private-data-key'

export function usePrivateDataScope() {
    const nuxtApp = useNuxtApp()

    const epoch = useState<number>(
        'session:epoch',
        () => 0
    )

    const transitioning = useState<boolean>(
        'session:transitioning',
        () => false
    )

    const keys = useState<string[]>(
        'session:private-data-keys',
        () => []
    )

    function register(key: string) {
        if (!isPrivateDataKey(key)) {
            throw new Error('Invalid private data key')
        }

        if (!keys.value.includes(key)) {
            keys.value.push(key)
        }
    }

    function begin():boolean {
        // 防止不同组件同时执行登录 / 退出登录
        if (transitioning.value) {
            return false
        }

        transitioning.value = true

        // 旧查询立即进入失效状态
        epoch.value++

        const previousKeys = [...keys.value]

        keys.value = []

        nuxtApp.runWithContext(() => {
            if (previousKeys.length > 0) {
                clearNuxtData(previousKeys)
            }

            // 额外清理符合命名规范的已有数据
            clearNuxtData(isPrivateDataKey)
        })

        return true
    }

    function finish() {
        transitioning.value = false
    }

    function isCurrent(value: number) {
        return (
            !transitioning.value
            && epoch.value === value
        )
    }

    return {
        epoch: readonly(epoch),
        transitioning: readonly(transitioning),

        register,
        begin,
        finish,
        isCurrent,
    }
}