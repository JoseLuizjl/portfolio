import test from 'node:test'
import assert from 'node:assert/strict'
import { repositories, contacts, technologyGroups } from '../src/data/portfolio.js'
import { getLanguageForLocale, translations } from '../src/i18n.js'
import { buildContactUrl } from '../src/utils/contact.js'

test('contact email draft preserves Unicode and reserved characters', () => {
  const url = new URL(buildContactUrl({ fullName: 'José & Ana', email: 'test+work@example.com', message: 'Hello? #a & b' }, translations.en.contact))
  assert.equal(url.origin, 'https://mail.google.com')
  assert.equal(url.searchParams.get('to'), contacts[0].value)
  assert.match(url.searchParams.get('body'), /José & Ana/)
  assert.match(url.searchParams.get('body'), /test\+work@example.com/)
  assert.match(url.searchParams.get('body'), /Hello\? #a & b/)
})

test('portfolio data covers all projects, technologies and updated experience', () => {
  assert.equal(repositories[0].id, 'agent-runner')
  assert.equal(contacts.length, 3)
  assert.ok(!contacts.some((contact) => contact.label === 'WhatsApp'))
  assert.ok(technologyGroups.find((group) => group.id === 'databases').items.includes('Redis'))
  assert.ok(!technologyGroups.flatMap((group) => group.items).includes('Copilot'))
  for (const language of Object.values(translations)) {
    assert.match(language.experience[0].date, /2026/)
    for (const project of repositories) assert.ok(language.projects.items[project.id].description)
    for (const group of technologyGroups) assert.ok(language.groupTitles[group.id])
  }
})


test('Brazilian Portuguese is selected only for pt-BR; other locales use English', () => {
  assert.equal(getLanguageForLocale('pt-BR'), 'pt')
  assert.equal(getLanguageForLocale('pt-br'), 'pt')
  assert.equal(getLanguageForLocale('pt-BR-u-nu-latn'), 'pt')
  for (const locale of ['pt-PT', 'pt', 'en-US', 'en-GB', 'es-ES', 'fr-FR', 'invalid_locale', undefined]) {
    assert.equal(getLanguageForLocale(locale), 'en')
  }
})
