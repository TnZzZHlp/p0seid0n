<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { ClassValue } from 'clsx'
import { cn } from '@/lib/utils'
import { DialogBackdrop, DialogClose, DialogContent as SdkDialogContent } from '@ui-sdk/vue/dialog'
import { useDialogDismiss, type PanelFocusProps, type PointerDownOutsideEvent } from './behaviour'
import { closeButton } from './styles'

defineOptions({ inheritAttrs: false })

export type DialogContentProps = PanelFocusProps & {
  /** Hides the built-in close button when the panel supplies its own. */
  hideClose?: boolean
  instant?: boolean
}

const props = withDefaults(defineProps<DialogContentProps>(), {
  hideClose: false,
  instant: false,
  initialFocus: undefined,
  finalFocus: undefined,
})

const attrs = useAttrs()
const forwarded = computed(() => {
  const rest = { ...attrs }
  delete rest.class
  return rest
})

const emit = defineEmits<{
  escapeKeyDown: [event: KeyboardEvent]
  pointerDownOutside: [event: PointerDownOutsideEvent]
  interactOutside: [event: Event]
}>()

useDialogDismiss({
  escapeKeyDown: (event) => emit('escapeKeyDown', event),
  pointerDownOutside: (event) => emit('pointerDownOutside', event),
  interactOutside: (event) => emit('interactOutside', event),
})
</script>

<template>
  <DialogBackdrop
    :class="
      cn(
        'fixed inset-0 z-40 bg-[color-mix(in_oklab,var(--color-ink)_45%,transparent)]',
        !props.instant &&
          'motion-safe:transition-opacity motion-safe:duration-[var(--p0seid0n-duration-slow)] motion-safe:ease-out-expo data-starting-style:motion-safe:opacity-0 data-ending-style:motion-safe:duration-[var(--p0seid0n-duration-fast)] data-ending-style:motion-safe:opacity-0',
      )
    "
  />
  <SdkDialogContent
    v-bind="forwarded"
    :initial-focus="initialFocus"
    :final-focus="finalFocus"
    aria-modal="true"
    :class="
      cn(
        'fixed inset-0 z-50 m-auto block h-fit w-[min(28rem,calc(100vw-2rem))]',
        'rounded-panel border border-line bg-raised p-6 shadow-popup outline-none',
        !props.instant &&
          'motion-safe:transition-[opacity,scale,translate] motion-safe:duration-[var(--p0seid0n-duration-slow)] motion-safe:ease-out-expo data-starting-style:motion-safe:translate-y-1.5 data-starting-style:motion-safe:scale-[0.96] data-starting-style:motion-safe:opacity-0 data-ending-style:motion-safe:duration-[var(--p0seid0n-duration-fast)] data-ending-style:motion-safe:translate-y-1 data-ending-style:motion-safe:scale-[0.97] data-ending-style:motion-safe:opacity-0',
        attrs.class as ClassValue,
      )
    "
  >
    <slot />
    <DialogClose v-if="!hideClose" aria-label="Close" :class="closeButton">
      <span aria-hidden="true">&#215;</span>
    </DialogClose>
  </SdkDialogContent>
</template>
