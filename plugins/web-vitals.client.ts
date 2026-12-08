import {
  onCLS,
  onINP,
  onLCP,
} from 'web-vitals'

import type { Metric } from 'web-vitals'

export default defineNuxtPlugin(() => {
  if (!import.meta.dev) {
    return
  }

  function report(metric: Metric) {
    console.info('[Web Vitals]', {
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
    })
  }

  onCLS(report)
  onINP(report)
  onLCP(report)
})