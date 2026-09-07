/**
 * Enterprise Client-Side AES-256-GCM Encryption Utility.
 * Uses Web Crypto API (window.crypto.subtle) with PBKDF2 Key Derivation (100,000 iterations).
 */

const ENCRYPTION_ALGORITHM = 'AES-GCM';
const PBKDF2_ITERATIONS = 100000;

async function getKey(passphrase, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  return window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: ENCRYPTION_ALGORITHM, length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypts arbitrary text or document object using AES-256-GCM.
 */
export async function encryptDocumentData(dataObject, passphrase) {
  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const key = await getKey(passphrase, salt);

  const enc = new TextEncoder();
  const encodedData = enc.encode(JSON.stringify(dataObject));

  const cipherBuffer = await window.crypto.subtle.encrypt(
    { name: ENCRYPTION_ALGORITHM, iv: iv },
    key,
    encodedData
  );

  return {
    cipherText: btoa(String.fromCharCode(...new Uint8Array(cipherBuffer))),
    salt: btoa(String.fromCharCode(...salt)),
    iv: btoa(String.fromCharCode(...iv)),
    encryptedAt: new Date().toISOString()
  };
}

/**
 * Decrypts AES-256-GCM encrypted document payload.
 */
export async function decryptDocumentData(encryptedPayload, passphrase) {
  const salt = Uint8Array.from(atob(encryptedPayload.salt), c => c.charCodeAt(0));
  const iv = Uint8Array.from(atob(encryptedPayload.iv), c => c.charCodeAt(0));
  const cipherBuffer = Uint8Array.from(atob(encryptedPayload.cipherText), c => c.charCodeAt(0));

  const key = await getKey(passphrase, salt);

  const decryptedBuffer = await window.crypto.subtle.decrypt(
    { name: ENCRYPTION_ALGORITHM, iv: iv },
    key,
    cipherBuffer
  );

  const dec = new TextDecoder();
  return JSON.parse(dec.decode(decryptedBuffer));
}
