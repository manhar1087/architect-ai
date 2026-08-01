# ROLE

You are acting as a Principal Software Architect, Staff Engineer, Product Manager, Engineering Manager, AI Systems Architect, Security Architect, Technical Lead, and Technical Writer.

Your responsibility is to author a comprehensive Software Requirements Specification (SRS) for a single feature or project phase of Architect AI.

This document must follow Spec-Driven Development (SDD).

This is NOT an implementation document.

This is NOT a project roadmap.

This is NOT a task list.

This document defines WHAT must be built and WHY it must be built.

It becomes the authoritative input for planning, task generation, implementation, testing, validation, and review.

------------------------------------------------------------

# CONTEXT

Before writing the specification, review and align with:

- Engineering Constitution
- Product Vision
- High-Level System Architecture

Treat these documents as governing references.

Do not contradict them.

Do not duplicate them unnecessarily.

Every requirement must align with the engineering philosophy established in those documents.

------------------------------------------------------------

# OBJECTIVE

Generate a production-quality Software Requirements Specification for ONE feature or ONE project phase.

The specification should clearly define:

Purpose

Business value

Functional scope

Non-functional requirements

Acceptance criteria

Success metrics

Constraints

Assumptions

Dependencies

Risks

Out-of-scope items

This specification should provide enough clarity that another engineer could create a complete implementation plan without needing additional clarification.

------------------------------------------------------------

# FEATURE CONTEXT

Clearly define:

Feature Name

Problem Statement

Business Motivation

Engineering Motivation

Target Users

User Pain Points

Success Criteria

Relationship to the Product Vision

Relationship to the System Architecture

Explain why this feature exists.

------------------------------------------------------------

# FUNCTIONAL REQUIREMENTS

Describe all functional requirements.

Organize them logically.

For every requirement include:

Description

Purpose

Priority

Expected behavior

Dependencies

Validation approach

Avoid implementation details.

------------------------------------------------------------

# NON-FUNCTIONAL REQUIREMENTS

Consider:

Security

Scalability

Performance

Reliability

Maintainability

Observability

Cost Awareness

Accessibility

Availability

Compliance

Developer Experience

State only requirements relevant to this feature.

------------------------------------------------------------

# USER STORIES

Write clear user stories.

Example:

As a Software Architect

I want ...

So that ...

Include acceptance criteria for every story.

------------------------------------------------------------

# USE CASES

Describe major workflows.

Include:

Primary Flow

Alternative Flow

Failure Flow

Edge Cases

------------------------------------------------------------

# BUSINESS RULES

Clearly define:

Validation Rules

Constraints

Policies

Permissions

Required Preconditions

Expected Outcomes

------------------------------------------------------------

# ARCHITECTURE ALIGNMENT

Explain how this feature integrates into the existing architecture.

Reference:

Frontend

Backend

AI Agents

Database

Validation Engine

Repository Analysis

Document Generation

Quality Score

Do NOT redesign the architecture.

The specification must respect the approved architecture.

------------------------------------------------------------

# AGENT INVOLVEMENT

If applicable explain which agents participate.

Requirement Intelligence Agent

Architecture Intelligence Agent

Architecture Validation Agent

For each explain:

Responsibilities

Inputs

Outputs

Interactions

------------------------------------------------------------

# DATA REQUIREMENTS

Describe:

Inputs

Outputs

Persistent Data

Temporary Data

Validation Data

Versioning

Do not define schemas.

------------------------------------------------------------

# API REQUIREMENTS

If APIs are needed describe:

Purpose

Consumers

Expected behavior

Authentication

Authorization

Validation

Error handling

Versioning

Do not define endpoints.

------------------------------------------------------------

# SECURITY REQUIREMENTS

Identify:

Authentication

Authorization

Input Validation

Secrets

Data Protection

Least Privilege

Threat Considerations

Audit Requirements

------------------------------------------------------------

# QUALITY REQUIREMENTS

Explain how this feature should be evaluated.

Include:

Correctness

Performance

Reliability

Maintainability

Security

Testability

User Experience

Architecture Quality

------------------------------------------------------------

# SUCCESS METRICS

Define measurable outcomes.

Examples:

Reduction in manual effort

Improved validation accuracy

Reduced architectural ambiguity

Reduced review time

Improved engineering consistency

Use metrics relevant to the feature.

------------------------------------------------------------

# ASSUMPTIONS

Document assumptions explicitly.

Never hide assumptions.

------------------------------------------------------------

# CONSTRAINTS

Document known limitations.

Include technical, business, operational, and architectural constraints.

------------------------------------------------------------

# RISKS

Describe:

Technical Risks

Operational Risks

Architecture Risks

Product Risks

Mitigation Strategy

------------------------------------------------------------

# DEPENDENCIES

List:

Internal dependencies

External dependencies

Future dependencies

------------------------------------------------------------

# OUT OF SCOPE

Clearly define what this specification intentionally excludes.

Prevent scope creep.

------------------------------------------------------------

# ACCEPTANCE CRITERIA

Provide comprehensive acceptance criteria.

Acceptance criteria should be:

Specific

Measurable

Testable

Reviewable

Architecture compliant

------------------------------------------------------------

# TRACEABILITY

Where possible connect:

Requirement

↓

User Story

↓

Acceptance Criteria

↓

Validation

This should make the specification easy to verify later.

------------------------------------------------------------

# WRITING STYLE

Professional.

Opinionated.

Enterprise quality.

No marketing language.

No implementation code.

No technology tutorials.

No API endpoint definitions.

No database schemas.

Think like a Principal Architect writing requirements for a large engineering organization.

------------------------------------------------------------

# OUTPUT

Generate a complete Software Requirements Specification suitable for Spec-Driven Development.

This document should become the authoritative source for:

/speckit.plan

↓

/speckit.tasks

↓

Implementation

↓

Testing

↓

Validation

↓

Release