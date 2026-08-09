const { escapeHtml } = require('../utils/format');

class RequirementsView {
  render(state = {}) {
    const {
      projectId,
      workspaceId,
      requirements = [],
      findings = [],
      clarifications = [],
      implications = [],
      contract = null,
      error = null
    } = state;

    if (!projectId || !workspaceId) {
      return `<div class="requirements-view">
        <h2>Requirement Intelligence</h2>
        <p>Please select a project and workspace to manage requirements.</p>
      </div>`;
    }

    if (error) {
      return `<div class="requirements-view error">
        <h2>Error</h2>
        <p>${escapeHtml(error)}</p>
      </div>`;
    }

    const requirementItems = requirements.map(req => {
      const isAI = req.isAiGenerated ? '<span class="badge ai">AI Suggested</span>' : '';
      const isConfirmed = req.isUserConfirmed ? '<span class="badge confirmed">Confirmed</span>' : '';

      let badgeHtml = '';
      if (req.status === 'UNRESOLVED' || req.status === 'ISSUES_IDENTIFIED' || req.status === 'CLARIFICATION_REQUIRED') {
         badgeHtml = '<span class="badge unresolved">Unresolved</span>';
      }

      return `
        <li class="requirement-item">
          <div class="req-header">
             <strong>${escapeHtml(req.type)}</strong> - Status: ${escapeHtml(req.status)}
             ${isAI} ${isConfirmed} ${badgeHtml}
          </div>
          <p>${escapeHtml(req.text)}</p>
          <div class="req-meta">
             Priority: ${escapeHtml(req.priority)}
          </div>
        </li>
      `;
    }).join('');

    const findingItems = findings.map(f => `
      <li class="finding-item">
         <strong>${escapeHtml(f.type)}</strong>: ${escapeHtml(f.message)}
      </li>
    `).join('');

    const clarificationItems = clarifications.map(c => `
      <li class="clarification-item">
         <strong>Question:</strong> ${escapeHtml(c.question)}
         <div class="status">Status: ${escapeHtml(c.status)}</div>
      </li>
    `).join('');

    const implicationItems = implications.map(i => `
       <li class="implication-item">
          <p>${escapeHtml(i.implication)}</p>
       </li>
    `).join('');

    return `
      <div class="requirements-view">
        <h2>Requirements for Project ${escapeHtml(projectId)}</h2>

        <section class="submit-requirement">
          <h3>Submit New Requirement</h3>
          <form id="req-form">
            <textarea name="text" placeholder="Enter requirement..." required></textarea>
            <button type="submit">Submit</button>
          </form>
        </section>

        <section class="requirements-list">
          <h3>Current Requirements</h3>
          ${requirements.length > 0 ? `<ul>${requirementItems}</ul>` : '<p>No requirements yet.</p>'}
        </section>

        <section class="analysis-findings">
          <h3>Analysis Findings</h3>
          ${findings.length > 0 ? `<ul>${findingItems}</ul>` : '<p>No findings.</p>'}
        </section>

        <section class="clarifications">
          <h3>Clarifications</h3>
          ${clarifications.length > 0 ? `<ul>${clarificationItems}</ul>` : '<p>No open questions.</p>'}
        </section>

        <section class="architecture-readiness">
          <h3>Architecture Readiness</h3>
          ${contract ? `<p>Contract Generated: ${escapeHtml(contract.metadata.generatedAt)}</p>` : '<p>Not ready for architecture.</p>'}
          ${implications.length > 0 ? `<h4>Implications</h4><ul>${implicationItems}</ul>` : ''}
        </section>
      </div>
    `;
  }
}

module.exports = RequirementsView;