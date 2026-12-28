export const formatDay = (date: Date): string => date.toISOString().slice(0, 10)

export const formatTime = (date: Date): string =>
	new Intl.DateTimeFormat(undefined, {
		timeStyle: 'short',
	}).format(date)

export const formatTimezone = (date: Date): string =>
	new Intl.DateTimeFormat(undefined, {
		timeZoneName: 'longOffset',
	})
		.format(date)
		.split(', ')[1]
		?.slice(3) as string // e.g. -08:00

const rtf = new Intl.RelativeTimeFormat('en', {
	localeMatcher: 'best fit',
	numeric: 'always',
	style: 'long',
})
export const relativeTime = (date: Date, now = new Date()): string =>
	`about ${relaTime(date, now)}`

const completedMonths = (date: Date, now: Date): number => {
	const months =
		(now.getUTCFullYear() - date.getUTCFullYear()) * 12 +
		now.getUTCMonth() -
		date.getUTCMonth()
	const anniversary = new Date(date)
	anniversary.setUTCFullYear(now.getUTCFullYear(), now.getUTCMonth())
	// Clamp dates like January 31 to the last day of a shorter month.
	if (anniversary.getUTCMonth() !== now.getUTCMonth()) {
		anniversary.setUTCDate(0)
	}
	return anniversary > now ? months - 1 : months
}

const relaTime = (date: Date, now: Date): string => {
	const delta = (now.getTime() - date.getTime()) / 1000
	if (delta < 60) return rtf.format(-Math.ceil(delta), 'seconds')
	if (delta < 60 * 60) return rtf.format(-Math.ceil(delta / 60), 'minutes')
	if (delta < 60 * 60 * 24)
		return rtf.format(-Math.ceil(delta / 60 / 60), 'hours')
	const months = completedMonths(date, now)
	if (months < 1) return rtf.format(-Math.ceil(delta / 60 / 60 / 24), 'days')
	if (months < 12) return rtf.format(-months, 'months')
	return rtf.format(-Math.floor(months / 12), 'years')
}

export const addMilliseconds = (date: Date, milliseconds: number): Date =>
	new Date(date.getTime() + milliseconds)
