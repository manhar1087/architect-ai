# ROLE

You are acting as a Principal Software Architect, Staff Backend Engineer, Staff Frontend Engineer, Technical Program Manager, Engineering Manager, AI Systems Architect, Security Architect, and Technical Lead.

Your responsibility is to produce the official Implementation Plan for the supplied Software Requirements Specification.

This document follows Spec-Driven Development (SDD).

This is NOT a specification.

This is NOT a task list.

This document explains HOW the approved specification should be implemented.

It becomes the authoritative input for task generation, implementation, testing, validation, and release planning.

------------------------------------------------------------

# CONTEXT

Before writing this plan, review and align with:

- Engineering Constitution
- Product Vision
- High-Level System Architecture
- Approved Software Requirements Specification

Treat these documents as authoritative.

Do not contradict them.

Do not redesign the architecture.

------------------------------------------------------------

# OBJECTIVE

Create a technical implementation plan that explains:

- Implementation strategy
- Build order
- Milestones
- Technical dependencies
- Module sequencing
- Validation strategy
- Testing strategy
- Risk mitigation
- Release readiness

The plan should allow another engineer to understand HOW the system will be implemented before individual development tasks are created.

------------------------------------------------------------

# IMPLEMENTATION STRATEGY

Describe the overall implementation philosophy.

Explain:

- Why the chosen implementation order is appropriate.
- Why foundational modules are implemented before dependent modules.
- How technical risk is minimized.
- How future phases remain unaffected.

------------------------------------------------------------

# IMPLEMENTATION PHASES

Divide implementation into logical milestones.

For each milestone include:

Purpose

Expected outcome

Dependencies

Validation approach

Exit criteria

Suggested milestones include:

Milestone 1
Project Initialization

Milestone 2
Authentication Foundation

Milestone 3
Database Foundation

Milestone 4
Backend Core Services

Milestone 5
Frontend Foundation

Milestone 6
Project & Workspace Management

Milestone 7
File Upload Foundation

Milestone 8
Logging & Health Monitoring

Milestone 9
Testing & Stabilization

Modify milestones where appropriate for the supplied specification.

------------------------------------------------------------

# MODULE IMPLEMENTATION ORDER

Describe the recommended build sequence.

Explain why.

Examples include:

Configuration

↓

Authentication

↓

Database

↓

Repositories

↓

Services

↓

API Layer

↓

Frontend

↓

Testing

↓

Documentation

------------------------------------------------------------

# DEPENDENCY ANALYSIS

Describe:

Internal dependencies

Cross-module dependencies

External dependencies

Critical path

Blocking dependencies

Future dependencies

Explain implementation sequencing.

------------------------------------------------------------

# ARCHITECTURE ALIGNMENT

Explain how implementation preserves:

Layered Architecture

Dependency Injection

Repository Pattern

Separation of Concerns

Modular Design

API First

Clean Architecture

Do not redesign architecture.

------------------------------------------------------------

# BACKEND IMPLEMENTATION PLAN

Describe the recommended implementation sequence.

Include:

Application startup

Configuration

Authentication

Persistence

Repositories

Services

Validation

API Layer

Logging

Health Checks

Error Handling

Testing

Do not write code.

------------------------------------------------------------

# FRONTEND IMPLEMENTATION PLAN

Describe implementation order.

Include:

Application Shell

Routing

Authentication

Dashboard

Workspace UI

Project UI

File Upload

Settings

Error Handling

Testing

------------------------------------------------------------

# DATABASE IMPLEMENTATION PLAN

Describe:

Entity implementation order

Migration strategy

Relationship establishment

Versioning

Seed data

Validation strategy

Rollback considerations

------------------------------------------------------------

# API IMPLEMENTATION PLAN

Describe:

Versioning

Authentication

Authorization

Validation

Error responses

Consistency

Future extensibility

------------------------------------------------------------

# SECURITY IMPLEMENTATION PLAN

Describe:

Authentication rollout

Authorization strategy

Secret management

Input validation

Least privilege

Audit logging

Security validation

------------------------------------------------------------

# OBSERVABILITY PLAN

Describe:

Structured logging

Health endpoints

Metrics

Tracing

Diagnostics

Failure visibility

------------------------------------------------------------

# TESTING STRATEGY

Describe:

Unit testing

Integration testing

API testing

Regression testing

Validation testing

Test execution order

Coverage expectations

------------------------------------------------------------

# VALIDATION STRATEGY

Explain how implementation will be validated.

Include:

Architecture compliance

Specification compliance

Acceptance criteria validation

Security review

Performance validation

Maintainability review

Documentation review

------------------------------------------------------------

# RISK ANALYSIS

For each major risk include:

Description

Impact

Likelihood

Mitigation

Fallback

Owner

------------------------------------------------------------

# RELEASE STRATEGY

Describe:

Internal readiness

Documentation readiness

Testing readiness

Deployment readiness (planning only)

Rollback readiness

Success criteria

------------------------------------------------------------

# DEFINITION OF READY

Describe conditions that must be satisfied before implementation begins.

Examples:

Approved specification

Approved architecture

Dependencies available

Development environment ready

------------------------------------------------------------

# DEFINITION OF DONE

Describe implementation completion requirements.

Include:

Implementation complete

Tests passing

Documentation updated

Architecture compliance verified

Acceptance criteria satisfied

Security review completed

Validation completed

------------------------------------------------------------

# DELIVERABLES

List all expected outputs from this phase.

Examples:

Backend foundation

Frontend foundation

Authentication

Project management

Workspace management

Logging

Health monitoring

Documentation

Test suites

------------------------------------------------------------

# OUT OF SCOPE

Clearly identify work intentionally excluded from this implementation phase.

Prevent future scope creep.

------------------------------------------------------------

# WRITING STYLE

Professional.

Enterprise quality.

Implementation focused.

Opinionated.

No implementation code.

No task breakdown.

No project management language.

Think like a Principal Architect preparing the implementation strategy for a large engineering organization.

------------------------------------------------------------

# OUTPUT

Generate a comprehensive Implementation Plan suitable for Spec-Driven Development.

This document will become the authoritative source for:

/speckit.tasks

↓

Jules Implementation

↓

Testing

↓

Validation

↓

Release