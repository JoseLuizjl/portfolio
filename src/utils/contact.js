import { contacts } from '../data/portfolio.js'

export function buildContactUrl({ fullName, email, message }, labels) {
  const body = [labels.greeting, '', labels.messageIntro, '', message.trim(), '', labels.closing, fullName.trim(), email.trim()].join('\n')
  const url = new URL('https://mail.google.com/mail/')
  url.search = new URLSearchParams({ view: 'cm', fs: '1', to: contacts[0].value, su: labels.subject, body })
  return url.toString()
}
