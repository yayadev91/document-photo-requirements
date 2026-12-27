import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import dataset, {
  getRequirement,
  getRequirementById,
  listByCountry,
  listByDocumentType,
  records,
  version,
} from '../index.js'

const json = JSON.parse(readFileSync(new URL('../document-photo-requirements.json', import.meta.url), 'utf8'))
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

test('index.js carries exactly the released JSON', () => {
  assert.deepEqual(dataset, json)
  assert.equal(records.length, json.recordCount)
})

test('package version is the content version', () => {
  assert.equal(version, json.datasetVersion)
  assert.equal(pkg.version, json.datasetVersion)
})

test('lookups', () => {
  const us = getRequirement('us', 'passport')
  assert.equal(us?.id, 'US:passport')
  assert.equal(us, getRequirementById('US:passport'))
  assert.equal(getRequirement('XX', 'passport'), undefined)
  assert.deepEqual(
    listByCountry('fr').map((record) => record.id),
    ['FR:idPhoto', 'FR:passport'],
  )
  assert.equal(listByDocumentType('visa').length, json.records.filter((r) => r.documentType === 'visa').length)
})

test('every record names its official source and guide', () => {
  for (const record of records) {
    assert.match(record.officialSourceUrl, /^https:\/\//, record.id)
    assert.match(record.canonicalGuideUrl, /^https:\/\/passportvisaphotostudio\.com\//, record.id)
    assert.match(record.lastReviewed, /^\d{4}-\d{2}-\d{2}$/, record.id)
  }
})
