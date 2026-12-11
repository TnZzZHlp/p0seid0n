<script setup lang="ts">
import {
  Toast as SdkToast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastTitle,
} from '@ui-sdk/vue/toast'
import { cn } from '@/lib/utils'
import type { ToastRecord } from './context'
import {
  toastAccent,
  toastAction,
  toastActions,
  toastCard,
  toastDescription,
  toastDismiss,
  toastTitle,
} from './styles'

defineProps<{ record: ToastRecord }>()
</script>

<template>
  <SdkToast
    :class="
      cn(
        toastCard,
        'relative flex-nowrap overflow-hidden pl-5 motion-safe:transition-[opacity,scale,translate] motion-safe:duration-[var(--p0seid0n-duration-slow)] motion-safe:ease-out-expo data-starting-style:motion-safe:opacity-0 data-starting-style:motion-safe:translate-y-2.5 data-starting-style:motion-safe:scale-[0.97] data-ending-style:pointer-events-none data-ending-style:motion-safe:duration-[var(--p0seid0n-duration-normal)] data-ending-style:motion-safe:opacity-0 data-ending-style:motion-safe:translate-x-4 data-ending-style:motion-safe:scale-[0.97]',
      )
    "
    :style="{ order: record.version }"
    :data-toast-id="record.id"
  >
    <span :class="toastAccent(record.variant)" aria-hidden="true" />
    <div class="min-w-0 flex-1">
      <ToastTitle :class="toastTitle" />
      <ToastDescription v-if="record.description" :class="toastDescription" />
      <div v-if="record.action" :class="toastActions">
        <ToastAction :class="toastAction" />
      </div>
    </div>
    <ToastClose aria-label="Dismiss notification" :class="toastDismiss">
      <span aria-hidden="true">&#215;</span>
    </ToastClose>
  </SdkToast>
</template>
