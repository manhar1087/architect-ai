const crypto = require('crypto');

class SessionManager {
  constructor(secret) {
    if (!secret) {
      throw new Error('SessionManager requires a secret key.');
    }
    this.secret = secret;
  }

  /**
   * Generates a simple JWT-like token.
   * Note: For simplicity, we are implementing a basic HMAC-SHA256 token without
   * a full JWT library to adhere to the rule of not introducing external libraries
   * unless explicitly required.
   */
  generateToken(payload, expiresIn = 86400) {
    const header = { alg: 'HS256', typ: 'JWT' };
    const now = Math.floor(Date.now() / 1000);

    // Add standard JWT claims
    const fullPayload = {
      ...payload,
      iat: now,
      exp: now + expiresIn,
    };

    const encodedHeader = this._base64UrlEncode(JSON.stringify(header));
    const encodedPayload = this._base64UrlEncode(JSON.stringify(fullPayload));

    const signature = this._sign(`${encodedHeader}.${encodedPayload}`);

    return `${encodedHeader}.${encodedPayload}.${signature}`;
  }

  /**
   * Verifies the token and returns the payload if valid.
   * Throws an error if invalid or expired.
   */
  verifyToken(token) {
    if (!token || typeof token !== 'string') {
      throw new Error('Invalid token format');
    }

    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new Error('Invalid token structure');
    }

    const [encodedHeader, encodedPayload, signature] = parts;

    // Verify signature
    const expectedSignature = this._sign(`${encodedHeader}.${encodedPayload}`);

    // Use timingSafeEqual to prevent timing attacks
    const signatureBuffer = Buffer.from(signature, 'base64url');
    const expectedBuffer = Buffer.from(expectedSignature, 'base64url');

    if (signatureBuffer.length !== expectedBuffer.length || !crypto.timingSafeEqual(signatureBuffer, expectedBuffer)) {
      throw new Error('Invalid signature');
    }

    // Decode and parse payload
    const payloadJson = Buffer.from(encodedPayload, 'base64url').toString('utf-8');
    let payload;
    try {
      payload = JSON.parse(payloadJson);
    } catch (e) {
      throw new Error('Invalid payload format');
    }

    // Check expiration
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < now) {
      throw new Error('Token expired');
    }

    return payload;
  }

  _base64UrlEncode(str) {
    return Buffer.from(str)
      .toString('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  }

  _sign(data) {
    return crypto
      .createHmac('sha256', this.secret)
      .update(data)
      .digest('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');
  }
}

module.exports = SessionManager;
