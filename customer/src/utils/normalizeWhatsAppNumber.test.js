import assert from 'node:assert/strict'
import test from 'node:test'
import normalizeWhatsAppNumber from './normalizeWhatsAppNumber.js'

test('converts a local Tanzanian number to its international format', () => {
  assert.equal(normalizeWhatsAppNumber('0671 533 265'), '255671533265')
})

test('preserves numbers already using an international country code', () => {
  assert.equal(normalizeWhatsAppNumber('+255 671 533 265'), '255671533265')
})

test('converts the international dialing prefix and handles an empty number', () => {
  assert.equal(normalizeWhatsAppNumber('00255 671 533 265'), '255671533265')
  assert.equal(normalizeWhatsAppNumber(''), '')
})
