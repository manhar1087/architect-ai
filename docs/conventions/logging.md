# Logging Conventions

This document outlines the logging and observability conventions for the Architect AI project.

## 1. Structured Logging

- **Format**: All backend logs must be output in a structured format, primarily JSON, so they can be easily ingested and queried by log management systems.
- **Context**: Logs should include relevant context, such as a request ID, user ID (if authenticated), timestamp, and the component or module originating the log.

## 2. Log Levels

- **ERROR**: Used for system failures, unhandled exceptions, or critical errors that require immediate attention.
- **WARN**: Used for unexpected behavior, deprecated usage, or situations that are not immediate failures but should be reviewed.
- **INFO**: Used for significant lifecycle events, such as application startup, authentication successes, project creation, or successful file uploads.
- **DEBUG**: Used for detailed execution paths, variable states, and diagnostic information intended only for development or deep troubleshooting. (Disabled by default in production).

## 3. What to Log

- **Authentication Events**: Login success, login failures, unauthorized access attempts.
- **Core Workflows**: Creation, update, or deletion of projects and workspaces.
- **File Handling**: Upload successes and validation rejections.
- **External Integrations**: Requests and responses to AI providers or external APIs (metadata only, not payload).
- **Errors**: All API errors returned to the client and internal service errors.

## 4. What NOT to Log (PII & Security)

- **Do NOT** log passwords, tokens, API keys, or session secrets.
- **Do NOT** log Personally Identifiable Information (PII) beyond a standard user identifier (e.g., UUID) needed for correlation.
- **Do NOT** log full file contents uploaded by users.
- Ensure that exception stack traces logged do not inadvertently leak sensitive environment variables or configuration data.

## 5. Health Monitoring

- Applications must expose a `/health` endpoint for readiness and liveness checks.
- The health check should indicate the status of the service and essential dependencies (e.g., database connectivity).
