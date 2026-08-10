const AIProvider = require('./provider');
const AppError = require('../errors/AppError');

class MockAIProvider extends AIProvider {
  constructor(options = {}) {
    super();
    this.failNext = options.failNext || false;
  }

  _checkFail() {
    if (this.failNext) {
      this.failNext = false;
      throw new Error('AI Provider failure simulated');
    }
  }

  async structureRequirements(text) {
    this._checkFail();
    // Deterministic mock behavior
    return [
      {
        originalInput: text,
        text: text,
        type: text.toLowerCase().includes('fast') ? 'NON_FUNCTIONAL' : 'FUNCTIONAL',
        isAiGenerated: true
      }
    ];
  }

  async analyzeRequirements(requirements) {
    this._checkFail();
    return requirements.map(r => ({
      requirementId: r.id,
      type: r.text.includes('ambiguous') ? 'AMBIGUITY' : 'INFO',
      message: 'Detected finding.'
    }));
  }

  async generateClarifications(findings) {
     this._checkFail();
     return findings.map(f => ({
       findingId: f.id,
       requirementId: f.requirementId,
       question: 'Can you clarify this finding?'
     }));
  }

  async identifyArchitectureImplications(requirements) {
     this._checkFail();
     return requirements.map(r => ({
       requirementId: r.id,
       implication: 'Requires a database.'
     }));
  }
}

module.exports = MockAIProvider;