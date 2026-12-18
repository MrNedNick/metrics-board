import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

// The generator applies a weekend dip to today's rolling history. Pin the date
// so the same seed produces the same totals while timers still run normally.
vi.setSystemTime(new Date(2026, 8, 27, 12))

// jsdom has no <dialog> behaviour, and the modal in the registry is built on
// the real element. This is the smallest stand-in that keeps the tests honest:
// open/close state and the close event, nothing else.
if (typeof HTMLDialogElement !== 'undefined' && !HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.open = false
    this.dispatchEvent(new Event('close'))
  }
}

// recharts measures its container; jsdom reports zero for everything.
Object.defineProperty(HTMLElement.prototype, 'offsetWidth', { configurable: true, value: 900 })
Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { configurable: true, value: 320 })
