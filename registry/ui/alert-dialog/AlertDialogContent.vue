<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { ClassValue } from 'clsx'
import { cn } from '@/lib/utils'
import {
  AlertDialogBackdrop,
  AlertDialogContent as SdkAlertDialogContent,
} from '@ui-sdk/vue/alert-dialog'
import type { DialogFinalFocus, DialogInitialFocus } from '@ui-sdk/vue/dialog'

defineOptions({ inheritAttrs: false })

export type AlertDialogContentProps = {
  initialFocus?: DialogInitialFocus
  finalFocus?: DialogFinalFocus
}

withDefaults(defineProps<AlertDialogContentProps>(), {
  initialFocus: '[data-p0seid0n-alert-cancel]',
  finalFocus: undefined,
})

const attrs = useAttrs()
const forwarded = computed(() => {
  const rest = { ...attrs }
  delete rest.class
  return rest
})
</script>

<template>
  <AlertDialogBackdrop
    class="fixed inset-0 z-40 bg-[color-mix(in_oklab,var(--color-ink)_45%,transparent)] motion-safe:transition-opacity motion-safe:duration-[var(--p0seid0n-duration-slow)] motion-safe:ease-out-expo data-starting-style:motion-safe:opacity-0 data-ending-style:motion-safe:duration-[var(--p0seid0n-duration-fast)] data-ending-style:motion-safe:opacity-0"
  />
  <SdkAlertDialogContent
    v-bind="forwarded"
    :initial-focus="initialFocus"
    :final-focus="finalFocus"
    :class="
      cn(
        'fixed inset-0 z-50 m-auto block h-fit w-[min(28rem,calc(100vw-2rem))]',
        'rounded-panel border border-line bg-raised p-6 shadow-popup outline-none',
        'motion-safe:transition-[opacity,scale,translate] motion-safe:duration-[var(--p0seid0n-duration-slow)] motion-safe:ease-out-expo data-starting-style:motion-safe:translate-y-1.5 data-starting-style:motion-safe:scale-[0.96] data-starting-style:motion-safe:opacity-0 data-ending-style:motion-safe:duration-[var(--p0seid0n-duration-fast)] data-ending-style:motion-safe:translate-y-1 data-ending-style:motion-safe:scale-[0.97] data-ending-style:motion-safe:opacity-0',
        attrs.class as ClassValue,
      )
    "
  >
    <slot />
  </SdkAlertDialogContent>
</template>
