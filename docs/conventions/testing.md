# Testing Conventions

This document outlines the testing conventions and expectations for the Architect AI project.

## 1. Testing Philosophy

The testing strategy is designed to provide high confidence in the foundational platform while keeping tests maintainable and fast. Tests should validate behavior, not implementation details.

## 2. Test Types

- **Unit Tests**: Test individual functions, classes, or modules in isolation. Dependencies should be mocked or stubbed.
- **Integration Tests**: Test interactions between modules, including persistence layers (database) and internal services. Real infrastructure (e.g., test database) should be used where practical instead of mocks.
- **API Tests**: Verify the behavior of API endpoints, focusing on request/response formats, validation, status codes, and authorization.
- **Frontend Component Tests**: Test UI components for rendering, state changes, and user interaction.

## 3. Test Location

Tests should be co-located with the code they test or organized in parallel structures, depending on the framework:
- Unit tests typically reside near the source files (e.g., `feature.spec.ts` or `feature_test.py` next to `feature.ts` or `feature.py`).
- Integration and API tests should be placed in a dedicated `/tests/integration` or `/tests/api` folder within the respective module (`frontend/` or `backend/`).

## 4. Coverage Expectations

- Focus on testing critical paths and core workflows (e.g., authentication, project creation, database interactions).
- While high coverage is encouraged, prioritize meaningful assertions over pure percentage metrics.
- All new features and bug fixes must include accompanying tests.

## 5. Test Data

- Use factories or dedicated fixtures to generate test data.
- Do not use production data in tests.
- Ensure tests are independent and clean up their state to avoid side-effects on subsequent tests.

## 6. Continuous Integration

- All tests must run successfully before a pull request can be merged.
- Tests should be executed as part of the standard pre-commit hook/script (`scripts/bootstrap.sh` or similar if configured).