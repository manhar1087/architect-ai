const test = require('node:test');
const assert = require('node:assert');
const RequirementsView = require('./requirementsView');

test('RequirementsView', async (t) => {
  const view = new RequirementsView();

  await t.test('Should render prompt if no project/workspace provided', () => {
    const html = view.render({});
    assert.ok(html.includes('Please select a project'));
  });

  await t.test('Should render empty states correctly', () => {
    const html = view.render({ projectId: 'p1', workspaceId: 'w1' });
    assert.ok(html.includes('Requirements for Project p1'));
    assert.ok(html.includes('No requirements yet.'));
    assert.ok(html.includes('No findings.'));
  });

  await t.test('Should render requirements with XSS protection', () => {
    const html = view.render({
        projectId: 'p1',
        workspaceId: 'w1',
        requirements: [{
            text: '<script>alert(1)</script>',
            type: 'FUNCTIONAL',
            status: 'STRUCTURED',
            priority: 'HIGH',
            isAiGenerated: true
        }]
    });

    assert.ok(!html.includes('<script>'));
    assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
    assert.ok(html.includes('AI Suggested'));
  });

  await t.test('Should render findings and clarifications', () => {
    const html = view.render({
        projectId: 'p1',
        workspaceId: 'w1',
        findings: [{ type: 'AMBIGUITY', message: 'Not clear' }],
        clarifications: [{ question: 'Why?', status: 'OPEN' }]
    });

    assert.ok(html.includes('AMBIGUITY'));
    assert.ok(html.includes('Not clear'));
    assert.ok(html.includes('Why?'));
  });

  await t.test('Should visually distinguish unresolved items', () => {
    const html = view.render({
        projectId: 'p1',
        workspaceId: 'w1',
        requirements: [{
            text: 'Needs clarification',
            type: 'FUNCTIONAL',
            status: 'CLARIFICATION_REQUIRED',
            priority: 'HIGH'
        }]
    });

    assert.ok(html.includes('Unresolved'));
  });
});