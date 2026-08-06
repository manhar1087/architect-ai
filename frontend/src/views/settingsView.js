const { escapeHtml } = require('../utils/format');

class SettingsView {
  render(settings = {}, error = null, successMsg = null) {
    const errorHtml = error ? `<div class="error-message">${escapeHtml(error)}</div>` : '';
    const successHtml = successMsg ? `<div class="success-message">${escapeHtml(successMsg)}</div>` : '';

    return `
      <div class="settings-view">
        <h2>User Settings</h2>
        ${errorHtml}
        ${successHtml}
        <form id="settingsForm">
          <div class="form-group">
            <label for="theme">Theme</label>
            <select id="theme" name="theme">
              <option value="light" ${settings.theme === 'light' ? 'selected' : ''}>Light</option>
              <option value="dark" ${settings.theme === 'dark' ? 'selected' : ''}>Dark</option>
            </select>
          </div>
          <div class="form-group">
            <label for="notifications">Email Notifications</label>
            <input type="checkbox" id="notifications" name="notifications" value="true" ${settings.notifications === 'true' ? 'checked' : ''} />
          </div>
          <button type="submit">Save Settings</button>
        </form>
      </div>
    `;
  }
}

module.exports = SettingsView;
