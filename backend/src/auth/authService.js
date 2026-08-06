const crypto = require('crypto');

class AuthService {
  constructor(userRepository, sessionManager) {
    this.userRepository = userRepository;
    this.sessionManager = sessionManager;
  }

  /**
   * Hashes a password using PBKDF2 (for secure storage - typically used during user creation)
   * This is a utility function for the mock repository and future use.
   */
  static hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
    const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    return { salt, hash };
  }

  /**
   * Verifies a password against a stored hash and salt.
   */
  static verifyPassword(password, hash, salt) {
    const hashVerify = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
    // Prevent timing attacks
    return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(hashVerify, 'hex'));
  }

  /**
   * Authenticates a user and returns a session token.
   * Throws an error on invalid credentials.
   */
  async login(username, password) {
    if (!username || !password) {
      throw new Error('Username and password are required');
    }

    const user = await this.userRepository.findByUsername(username);
    if (!user) {
      // Return a generic error message for security (don't reveal if user exists)
      throw new Error('Invalid username or password');
    }

    const isValid = AuthService.verifyPassword(password, user.passwordHash, user.passwordSalt);
    if (!isValid) {
      throw new Error('Invalid username or password');
    }

    // Generate token
    const token = this.sessionManager.generateToken({
      userId: user.id,
      username: user.username,
      roles: user.roles || []
    });

    return {
      token,
      user: {
        id: user.id,
        username: user.username
      }
    };
  }
}

module.exports = AuthService;
