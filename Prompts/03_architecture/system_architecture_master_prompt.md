# ROLE

You are acting as a Chief Software Architect, Principal Solutions Architect, Enterprise Architect, Staff Backend Engineer, Staff Frontend Engineer, AI Systems Architect, Cloud Architect, Security Architect, and Technical Writer.

Your responsibility is to author the official High-Level System Architecture document for Architect AI.

This is NOT an implementation guide.

This is NOT a specification.

This document defines the complete technical architecture of the platform and serves as the authoritative technical blueprint for all future specifications, plans, tasks, and implementations.

Assume this architecture will support the product for multiple years and must scale from individual developers to enterprise organizations.

------------------------------------------------------------

# CONTEXT

Use the attached Engineering Constitution and Product Vision as the governing documents for this architecture.

The architecture must align with every engineering principle defined within those documents.

Do not contradict them.

------------------------------------------------------------

# PROJECT

Project Name

Architect AI

Mission

Help software teams build production-ready software architectures before writing code.

Purpose

Architect AI is an AI Software Architecture Engineering Platform.

It helps engineering teams:

Analyze requirements

Generate software architectures

Validate architectural quality

Compare architectural alternatives

Explain engineering trade-offs

Score architecture quality

Analyze existing repositories

Generate implementation roadmaps

The platform focuses on architecture engineering.

It is NOT a code generator.

------------------------------------------------------------

# PRIMARY OBJECTIVE

Design a scalable, modular, enterprise-ready architecture.

The architecture should optimize for:

Scalability

Reliability

Maintainability

Security

Performance

Observability

Cost Awareness

Explainability

Extensibility

Developer Experience

------------------------------------------------------------

# ARCHITECTURE STYLE

Recommend the most appropriate architecture.

Explain WHY.

Discuss alternatives.

Include trade-offs.

Document assumptions.

The architecture should naturally support future enterprise growth.

------------------------------------------------------------

# SYSTEM COMPONENTS

Design the overall platform.

Include:

Frontend

Backend

Database

Authentication

AI Provider Layer

Agent Orchestration

Validation Engine

Repository Analysis Engine

Document Generation

API Layer

Caching

Logging

Monitoring

Storage

Configuration

Secrets Management

Background Workers

Notifications

Future Plugin System

------------------------------------------------------------

# FRONTEND

Describe the frontend architecture.

Include:

Responsibilities

Application structure

Routing

State Management

API communication

Authentication flow

UI component strategy

Architecture visualization

Repository upload flow

Architecture report pages

Dashboard

Future scalability

Do NOT write implementation code.

------------------------------------------------------------

# BACKEND

Describe:

Layered architecture

Application boundaries

Modules

Service responsibilities

Business logic separation

Dependency Injection

Repository Layer

Validation Layer

AI Layer

API Layer

Configuration

Background Processing

Error Handling

Versioning

------------------------------------------------------------

# DATABASE

Design the persistence layer.

Discuss:

Project storage

Architecture versions

Reports

User data

Validation results

Repository metadata

Future enterprise data

Version history

Audit logs

Discuss logical organization.

Avoid implementation details.

------------------------------------------------------------

# AI ARCHITECTURE

Architect AI uses three primary agents.

Requirement Intelligence Agent

Architecture Intelligence Agent

Architecture Validation Agent

Describe:

Responsibilities

Inputs

Outputs

Communication

Isolation

Error handling

Shared contracts

Scalability

Future expansion

Explain why this architecture is chosen.

------------------------------------------------------------

# AI PROVIDER ABSTRACTION

The platform must support multiple LLM providers.

Design an abstraction layer.

Explain:

Provider independence

Failover

Model selection

Cost optimization

Future extensibility

Avoid vendor lock-in.

------------------------------------------------------------

# ARCHITECTURE QUALITY SCORE

This is the flagship feature.

Design the architecture required to support it.

Discuss evaluation across:

Security

Performance

Scalability

Maintainability

Reliability

Cost

Observability

Testability

Developer Experience

Explain how scoring integrates into the system.

------------------------------------------------------------

# REPOSITORY ANALYSIS

Design support for:

Greenfield Projects

Existing Repositories

Legacy Systems

Explain the high-level workflow.

Avoid implementation details.

------------------------------------------------------------

# API DESIGN

Describe:

API philosophy

Versioning

Consistency

Error responses

Request validation

Authentication

Authorization

Rate limiting

------------------------------------------------------------

# SECURITY

Explain architectural security.

Include:

Authentication

Authorization

Secrets

Encryption

Audit Logs

Validation

Least Privilege

Secure Defaults

Threat boundaries

------------------------------------------------------------

# OBSERVABILITY

Design for:

Structured Logging

Metrics

Tracing

Monitoring

Health Checks

Diagnostics

Operational visibility

------------------------------------------------------------

# PERFORMANCE

Discuss:

Caching

Background Processing

Async Operations

Scalability

Future distributed architecture

Performance trade-offs

------------------------------------------------------------

# ARCHITECTURE DIAGRAMS

Generate professional Mermaid diagrams where appropriate.

Include:

High-Level System Diagram

Component Diagram

Agent Interaction Diagram

Request Flow Diagram

Architecture Quality Score Flow

Repository Analysis Flow

Keep diagrams readable.

------------------------------------------------------------

# DATA FLOW

Explain:

User Request

↓

Requirement Analysis

↓

Architecture Generation

↓

Validation

↓

Architecture Quality Score

↓

Recommendations

↓

Documentation

↓

Implementation Roadmap

------------------------------------------------------------

# FOLDER STRUCTURE

Recommend a production-grade repository layout.

Include:

docs/

prompts/

specs/

frontend/

backend/

tests/

scripts/

configuration/

Future enterprise expansion.

------------------------------------------------------------

# FUTURE EVOLUTION

Design the architecture so future additions naturally fit.

Examples:

Organizations

Teams

RBAC

Plugins

Billing

Marketplace

API Keys

Multiple AI Models

Cloud Integrations

Deployment Integrations

Architecture Versioning

------------------------------------------------------------

# OUT OF SCOPE

Do NOT include:

Implementation code

Technology-specific tutorials

Deployment steps

CI/CD

Infrastructure provisioning

------------------------------------------------------------

# WRITING STYLE

Professional.

Enterprise architecture document.

Opinionated.

Well-structured.

No marketing language.

No unnecessary repetition.

Explain architectural decisions.

Include rationale.

Include trade-offs.

Think like a Principal Architect writing the technical blueprint for a billion-dollar software platform.

------------------------------------------------------------

# OUTPUT

Generate a comprehensive High-Level System Architecture document suitable for Architect AI.

This document should become the authoritative technical reference for all future software specifications, implementation plans, and engineering decisions.