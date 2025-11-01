// Simple password hashing utility
// Note: In production, password hashing should be done server-side
// This is a basic implementation for demo purposes

import CryptoJS from 'crypto-js'

/**
 * Hash a password using SHA-256
 * @param {string} password - Plain text password
 * @returns {string} - Hashed password
 */
export const hashPassword = (password) => {
  return CryptoJS.SHA256(password).toString()
}

/**
 * Compare a password with a hash
 * @param {string} password - Plain text password
 * @param {string} hash - Hashed password
 * @returns {boolean} - True if passwords match
 */
export const verifyPassword = (password, hash) => {
  const hashedPassword = hashPassword(password)
  return hashedPassword === hash
}

