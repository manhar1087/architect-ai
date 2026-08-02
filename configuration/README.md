# Configuration and Environment Model

This document outlines the foundational configuration model for Architect AI Phase 1, detailing how settings are managed, overridden by environment, and securely provided to both the backend and frontend components.

## Configuration Principles

- **Security by default:** Sensitive values (secrets, keys, database passwords) must never be committed to source control. They should only be provided via the local `.env` file or native environment variables.
- **Environment-awareness:** Configuration changes across `development` and `production` environments.
- **Single source of truth:** Standard configuration is defined in JSON files, while environment-specific sensitive values override them.

## File Structure

The `configuration/` directory contains the baseline configuration for the platform:

- `.env.example`: A template containing all expected environment variables (e.g., ports, database URL, secrets).
- `default.json`: Baseline, non-sensitive configuration defaults common to all environments.
- `development.json`: Overrides and specific settings used when running in a local development environment.
- `production.json`: Overrides for production environments (e.g., stricter CORS, structured logging).

*Note: The `.env` file is generated locally and must never be committed. It should contain actual secrets and environment-specific values.*

## How to Initialize Configuration

Before running the application, you must run the bootstrap script to initialize your local `.env` file:

```bash
./scripts/bootstrap.sh
```

This script will copy `.env.example` to `.env` if it does not already exist, and validate that the necessary base JSON configuration files are present. You should then update the `.env` file with any actual local credentials required.

## Backend Consumption

The backend services should read the JSON configuration based on the current `NODE_ENV` (falling back to `default.json`). Sensitive values should be read from the environment variables directly using libraries like `dotenv`.

## Frontend Consumption

Frontend components should typically only receive configuration required for API interaction and UI feature flags. For Vite-based projects, environment variables prefixed with `VITE_` (e.g., `VITE_API_URL`) will be exposed to the application.
