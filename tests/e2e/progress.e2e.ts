import assert from 'node:assert/strict'
import { test } from 'node:test'

import { BrowserSession } from './browser.ts'

test('determinate progress keeps the indicator full-width as the value changes', async () => {
  const session = await BrowserSession.launch()
  try {
    await session.goto('/components/progress')
    const track = '[role="progressbar"][aria-label="Upload progress"]'
    await session.click('.example-surface button')
    await session.waitFor((selector) => {
      return document.querySelector(selector)?.getAttribute('aria-valuenow') === '82'
    }, [track])

    const widths = await session.evaluate((selector) => {
      const bar = document.querySelector<HTMLElement>(selector)!
      const indicator = bar.querySelector<HTMLElement>('[data-slot="progress-indicator"]')!
      return { track: bar.offsetWidth, indicator: indicator.offsetWidth }
    }, track)
    assert.equal(widths.indicator, widths.track)
  } finally {
    await session.close()
  }
})
