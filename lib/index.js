"use strict"

const crypto = require("crypto")

const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyz"

// The largest multiple of the alphabet length that fits in a byte.
// Bytes above it are discarded to avoid modulo bias.
const MAX_BYTE = 256 - (256 % ALPHABET.length)

/**
 * idy
 * Generates a random id and potentially unique.
 *
 * @name Idy
 * @function
 * @param {Number} length The id length (default: 10).
 * @return {String} The generated id.
 */
const idy = module.exports = length => {
    length = length || 10;
    let res = ""
    while (res.length < length) {
        const bytes = crypto.randomBytes(length - res.length + 8)
        for (let i = 0; i < bytes.length && res.length < length; ++i) {
            if (bytes[i] < MAX_BYTE) {
                res += ALPHABET[bytes[i] % ALPHABET.length]
            }
        }
    }
    return res
}
