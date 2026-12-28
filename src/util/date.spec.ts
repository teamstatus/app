import { describe, test } from 'node:test'
import assert from 'node:assert/strict'
import {
	addMilliseconds,
	formatDay,
	formatTime,
	formatTimezone,
	relativeTime,
} from './date.ts'

describe('date utils', () => {
	const d = new Date('2024-02-07T20:25:37.163Z')
	test('addMilliseconds()', () => {
		assert.equal(
			addMilliseconds(d, 1000).getTime(),
			new Date('2024-02-07T20:25:38.163Z').getTime(),
		)
	})

	test('formatDay()', () => assert.equal(formatDay(d), '2024-02-07'))
	test('formatTime()', () => assert.equal(formatTime(d), '9:25 PM')) // Users time-zone format
	test('formatTimezone()', () => assert.equal(formatTimezone(d), '+01:00'))
	test('relativeTime()', () => {
		const now = new Date('2024-02-07T21:25:37.163Z')
		assert.equal(relativeTime(d, now), 'about 1 hour ago')
	})
	test('relativeTime() counts complete months across years', () => {
		assert.equal(
			relativeTime(
				new Date('2023-12-14T17:31:14.458Z'),
				new Date('2024-04-29T10:12:35.166Z'),
			),
			'about 4 months ago',
		)
	})
	test('relativeTime() handles a shorter month ending on leap day', () => {
		const start = new Date('2024-01-31T12:00:00Z')
		assert.equal(
			relativeTime(start, new Date('2024-02-29T11:59:59Z')),
			'about 29 days ago',
		)
		assert.equal(
			relativeTime(start, new Date('2024-02-29T12:00:00Z')),
			'about 1 month ago',
		)
	})
	test('relativeTime() counts complete years', () => {
		const now = new Date('2025-05-25T20:23:02.903Z')
		assert.equal(
			relativeTime(new Date('2023-08-22T23:15:57.401Z'), now),
			'about 1 year ago',
		)
		assert.equal(
			relativeTime(new Date('2023-05-25T20:23:02.903Z'), now),
			'about 2 years ago',
		)
	})
})
