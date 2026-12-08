"use strict"

const assert = require("assert")
const idy = require("../lib")

// Default length
assert.strictEqual(idy().length, 10)

// Custom lengths, including long ones
;[1, 5, 32, 100, 1000].forEach(len => {
    const id = idy(len)
    assert.strictEqual(id.length, len)
    assert.ok(/^[0-9a-z]+$/.test(id), `Invalid characters in ${id}`)
})

// Ids should not repeat
const seen = new Set()
for (let i = 0; i < 10000; ++i) {
    const id = idy()
    assert.ok(!seen.has(id), `Duplicate id: ${id}`)
    seen.add(id)
}

// The whole alphabet should be used
const chars = new Set(idy(10000))
assert.strictEqual(chars.size, 36)

console.log("All tests passed.")
