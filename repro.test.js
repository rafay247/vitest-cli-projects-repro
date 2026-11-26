import { expect, test } from 'vitest'

let running = 0
let maxRunning = 0

test.concurrent.each([1, 2, 3, 4, 5, 6])('concurrent %i', async () => {
  running++
  maxRunning = Math.max(maxRunning, running)
  await new Promise((resolve) => setTimeout(resolve, 50))
  running--
  expect(true).toBe(true)
})

test('--maxConcurrency=2 is used', () => {
  expect(maxRunning).toBe(2)
})

test('--execArgv=--no-warnings is used', () => {
  expect(process.execArgv).toContain('--no-warnings')
})

// should fail because of --expect.requireAssertions
test('no assertions', () => {})
