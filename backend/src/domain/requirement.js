const crypto = require('crypto');
const AppError = require('../errors/AppError');

const REQUIREMENT_TYPES = [
  'GOAL',
  'FUNCTIONAL',
  'NON_FUNCTIONAL',
  'CONSTRAINT',
  'ASSUMPTION',
  'DEPENDENCY',
  'RISK',
  'UNKNOWN'
];

const REQUIREMENT_STATES = [
  'ORIGINAL_INPUT',
  'EXTRACTED',
  'STRUCTURED',
  'ANALYZED',
  'ISSUES_IDENTIFIED',
  'CLARIFICATION_REQUIRED', // equivalent to "Clarification" in specs
  'USER_REVIEW',
  'REFINED', // equivalent to "Refined / Confirmed" in specs
  'CONFIRMED',
  'ARCHITECTURE_READY'
];

const REQUIREMENT_PRIORITIES = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'UNASSIGNED'];

class Requirement {
  constructor(data) {
    if (!data) {
      throw AppError.validation('Requirement data is required.');
    }

    if (!data.originalInput && !data.text) {
      throw AppError.validation('Requirement original input or text is required.');
    }

    this.id = data.id || crypto.randomUUID();
    this.projectId = data.projectId;
    this.workspaceId = data.workspaceId;
    this.originalInput = data.originalInput || data.text;
    this.text = data.text || data.originalInput;

    this.type = data.type || 'UNKNOWN';
    if (!REQUIREMENT_TYPES.includes(this.type)) {
      throw AppError.validation(`Invalid requirement type: ${this.type}`);
    }

    this.status = data.status || 'ORIGINAL_INPUT';
    if (!REQUIREMENT_STATES.includes(this.status)) {
      throw AppError.validation(`Invalid requirement status: ${this.status}`);
    }

    this.priority = data.priority || 'UNASSIGNED';
    if (!REQUIREMENT_PRIORITIES.includes(this.priority)) {
      throw AppError.validation(`Invalid requirement priority: ${this.priority}`);
    }

    this.source = data.source || null;
    this.relatedRequirements = Array.isArray(data.relatedRequirements) ? data.relatedRequirements : [];
    this.dependencies = Array.isArray(data.dependencies) ? data.dependencies : [];

    // AI Analysis Flags / Derived state
    this.isAiGenerated = data.isAiGenerated || false;
    this.isUserConfirmed = data.isUserConfirmed || false;

    this.traceability = data.traceability || {
        history: [{
            status: this.status,
            timestamp: new Date().toISOString(),
            action: 'CREATED'
        }]
    };

    this.architectureRelevance = data.architectureRelevance || null;

    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  transitionTo(newState, action = 'STATUS_UPDATE') {
    if (!REQUIREMENT_STATES.includes(newState)) {
       throw AppError.validation(`Invalid requirement status: ${newState}`);
    }

    // Validate transition rules
    const stateIndex = REQUIREMENT_STATES.indexOf(this.status);
    const newIndex = REQUIREMENT_STATES.indexOf(newState);

    // Basic progression validation (allowing backward transitions for clarification/review)
    if (newState === 'ARCHITECTURE_READY' && this.status !== 'CONFIRMED' && this.status !== 'REFINED') {
        throw AppError.validation(`Cannot transition to ARCHITECTURE_READY from ${this.status}`);
    }

    this.status = newState;
    this.updatedAt = new Date().toISOString();
    this.traceability.history.push({
        status: this.status,
        timestamp: this.updatedAt,
        action: action
    });
  }

  confirm() {
      this.isUserConfirmed = true;
      this.transitionTo('CONFIRMED', 'USER_CONFIRMATION');
  }

  toJSON() {
    return { ...this };
  }
}

module.exports = {
  Requirement,
  REQUIREMENT_TYPES,
  REQUIREMENT_STATES,
  REQUIREMENT_PRIORITIES
};
