import { pragueNow, type PragueNow } from '~/lib/status'

// current Prague time, client only
export const usePragueNow = () => {
  const now = ref<PragueNow | null>(null)
  let timer: ReturnType<typeof setInterval> | undefined

  onMounted(() => {
    now.value = pragueNow()
    timer = setInterval(() => (now.value = pragueNow()), 60_000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  return now
}
