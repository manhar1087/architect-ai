const { Setting } = require('../database/schema');

class SettingService {
  constructor(settingRepository) {
    this.settingRepository = settingRepository;
  }

  /**
   * Gets a setting for a user, falling back to the global setting if not found.
   */
  async getSetting(key, userId = null) {
    if (!key) {
      throw new Error('Setting key is required');
    }

    if (userId) {
      const userSetting = await this.settingRepository.findByKey(key, userId);
      if (userSetting) {
        return userSetting;
      }
    }

    const globalSetting = await this.settingRepository.findByKey(key, null);
    if (!globalSetting) {
      throw new Error(`Setting not found for key: ${key}`);
    }

    return globalSetting;
  }

  /**
   * Creates or updates a setting.
   */
  async updateSetting(key, value, userId = null) {
    if (!key || value === undefined) {
      throw new Error('Setting key and value are required');
    }

    // Basic validation: safely reject invalid generic types if needed,
    // but typically everything can be stringified. We prevent empty keys.
    if (typeof key !== 'string' || key.trim() === '') {
      throw new Error('Invalid setting key');
    }

    const existing = await this.settingRepository.findByKey(key, userId);

    if (existing) {
      return await this.settingRepository.update(existing.id, { value, updatedAt: Date.now() });
    } else {
      const newSetting = new Setting({
        id: `s_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        key,
        value,
        userId
      });
      return await this.settingRepository.create(newSetting);
    }
  }
}

module.exports = SettingService;
