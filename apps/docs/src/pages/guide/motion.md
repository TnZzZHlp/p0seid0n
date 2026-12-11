---
title: Motion
---

<script setup lang="ts">
import MotionInspector from '../../examples/motion-inspector.vue'
</script>

# Motion

Motion in p0seid0n is fast, directional and token-driven: overlays emerge from
their trigger edge, segmented indicators glide along their track, and exits run
shorter than entries so dismissal never blocks the next click.

## Motion tokens

Every duration and easing curve lives in `styles/p0seid0n.css` alongside the
colour and radius tokens, and is bridged into Tailwind v4 through `@theme inline`:

| Token | Default | Purpose |
| --- | --- | --- |
| `--p0seid0n-duration-fast` | `120ms` | exits, hover highlights, check indicators |
| `--p0seid0n-duration-normal` | `160ms` | menus, tooltips, inputs, switches, tab panels |
| `--p0seid0n-duration-slow` | `200ms` | modal dialogs, backdrops, sliding tab pill, toast reflow, drawer exit |
| `--p0seid0n-duration-drawer` | `280ms` | drawer entry |
| `--p0seid0n-ease-out` | `cubic-bezier(0.23, 1, 0.32, 1)` | crisp deceleration on entry and exit |
| `--p0seid0n-ease-in-out` | `cubic-bezier(0.77, 0, 0.175, 1)` | movement between on-screen positions |
| `--p0seid0n-ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` | smooth drawer entry and exit |
| `--p0seid0n-ease-spring` | `cubic-bezier(0.22, 1, 0.36, 1)` | button detent, switch thumb, sliding tab indicator |

## Inspect in slow motion

Flip the switch below to multiply all four `--p0seid0n-duration-*` tokens by 4x
on `<html>`, then interact with any control in the preview:

<Example name="motion-inspector"><MotionInspector /></Example>

## Reduced motion

Components gate motion with `motion-safe:` or disable transitions with
`motion-reduce:transition-none` so changes don't animate under
`prefers-reduced-motion: reduce`.

Next: browse components starting with [Button](/components/button).
