import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { runInNewContext } from 'node:vm'

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1])
assert.equal(scripts.length, 3)
const [rules, dataset] = scripts
const lab = runInNewContext(rules + '\nEvidenceLab', Object.create(null), { timeout: 1000 })
const cases = JSON.parse(dataset.trim().replace(/^const RECORDS = /, '').replace(/;$/, ''))

const key = [
  ['omitted', 1, [2]],
  ['named', 2, [0, 3]],
  ['truncated', 0, [1, 2]],
  ['sibling', 3, [2]],
  ['trials', 1, [0, 2]]
]

test('both languages describe the same five cases with distinct stable IDs', () => {
  assert.deepEqual(cases.map(c => [c.id, c.correct, c.need]), key)
  assert.deepEqual(cases.map(c => c.type), ['public', 'public', 'synthetic', 'synthetic', 'synthetic'])
  for (const c of cases) {
    assert.equal(c.opts.length, 4)
    assert.equal(c.records.length, 4)
    const text = [c.title, c.tag, c.prompt, c.why, c.principle, ...c.opts]
    for (const [label, excerpt, description] of c.records) {
      assert.ok(excerpt.trim())
      text.push(label, description)
    }
    for (const pair of text) {
      assert.equal(pair.length, 2)
      assert.ok(pair.every(x => x.trim().length > 0))
    }
  }
})

test('verdict, support and precision stay separate across 900 answer combinations', () => {
  let total = 0
  for (const [i, c] of cases.entries()) {
    const [, correct, need] = key[i]
    const maskNeeded = need.reduce((mask, j) => mask | (1 << j), 0)
    for (let verdict = 0; verdict < 4; verdict++) {
      for (let mask = 1; mask < 16; mask++) {
        const citations = [0, 1, 2, 3].filter(j => mask & (1 << j))
        for (const confidence of [50, 75, 95]) {
          const result = lab.score(c, { verdict, citations, confidence })
          const right = verdict === correct
          const supported = right && (mask & maskNeeded) === maskNeeded
          assert.equal(result.correct, right)
          assert.equal(result.supported, supported)
          assert.equal(result.precise, right && mask === maskNeeded)
          assert.equal(result.highRisk, !supported && confidence === 95)
          assert.deepEqual([...result.missing], need.filter(j => !(mask & (1 << j))))
          assert.deepEqual([...result.extras], citations.filter(j => !(maskNeeded & (1 << j))))
          total++
        }
      }
    }
  }
  assert.equal(total, 900)
})

test('missing, duplicate and out-of-range choices are rejected', () => {
  const valid = { verdict: 1, confidence: 75, citations: [2] }
  for (const change of [
    { verdict: null }, { verdict: 4 }, { confidence: 80 },
    { citations: [] }, { citations: [1, 1] }, { citations: [4] }
  ]) assert.throws(() => lab.score(cases[0], { ...valid, ...change }), { name: 'RangeError' })
})

test('a right answer can be unsupported, even at 95% confidence', () => {
  const answers = key.map(([, verdict, citations]) => ({ verdict, citations, confidence: 95 }))
  assert.deepEqual({ ...lab.summary(cases, answers) }, {
    n: 5, accurate: 5, supported: 5, precise: 5, confidentMisses: 0, transfers: 3
  })
  answers[2] = { ...answers[2], citations: [0] }
  answers[4] = { ...answers[4], citations: [0, 1, 2] }
  assert.deepEqual({ ...lab.summary(cases, answers) }, {
    n: 5, accurate: 5, supported: 4, precise: 3, confidentMisses: 1, transfers: 2
  })
  assert.equal(lab.summary(cases, [answers[0], null, null, null, null]).n, 1)
})

test('the workshop distinguishes missed tests, helpers and backups', () => {
  const misses = mode => [...lab.simulate(mode)].filter(r => !r.ok).map(r => r.path)
  assert.deepEqual(misses('original'), ['tests/view.test.tsx', 'tests/cli/item.test.tsx'])
  assert.deepEqual(misses('contains'), ['tests/view.test.ts.old'])
  assert.deepEqual(misses('all'), ['tests/helpers.tsx'])
  assert.deepEqual(misses('explicit'), [])
  assert.equal(lab.simulate('explicit').length, 7)
})
