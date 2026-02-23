import CryptoJS from 'crypto-js';

const AES_KEY = CryptoJS.enc.Utf8.parse('ddfbccae-b4c4-11');
const AES_IV = CryptoJS.enc.Utf8.parse('ddfbccae-b4c4-11');

export const aesEncrypt = (plaintext: object): string => {
  const jsonStr = JSON.stringify(plaintext);
  const encrypted = CryptoJS.AES.encrypt(jsonStr, AES_KEY, {
    iv: AES_IV,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
return encrypted.ciphertext.toString(CryptoJS.enc.Hex);

};

export const aesDecrypt = (hexCiphertext: string): object => {
  // Step 1: Convert hex string to WordArray
  const ciphertextWA = CryptoJS.enc.Hex.parse(hexCiphertext);

  // Step 2: Manually create CipherParams
  const cipherParams = CryptoJS.lib.CipherParams.create({
    ciphertext: ciphertextWA,
  });

  // Step 3: Decrypt using AES
  const decrypted = CryptoJS.AES.decrypt(cipherParams, AES_KEY, {
    iv: AES_IV,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  // Step 4: Convert to UTF-8 string
  const plainText = decrypted.toString(CryptoJS.enc.Utf8);

  return safeJsonParse(plainText);
};

const safeJsonParse = (data: string): object => {
  try {
    const fixedStr = data
      .replace(/'/g, '"')
      .replace(/Decimal\("(\d+\.\d+)"\)/g, '$1')
      .replace(/\bTrue\b/g, 'true')
      .replace(/\bFalse\b/g, 'false');
    return JSON.parse(fixedStr);
  } catch {
    return {};
  }
};

export const EncriptionService = () => {
  return {
    requestEncrypt: aesEncrypt,
    responseDecrypt: aesDecrypt,
  };
};