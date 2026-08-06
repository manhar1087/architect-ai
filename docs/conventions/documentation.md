# Documentation Conventions

This document outlines the conventions for writing documentation in the Architect AI project.

## 1. Documentation Structure

All project documentation should be maintained in the `/docs` directory at the repository root, organized by topic:

- `/docs/architecture/` - System architecture, architectural decisions, and design principles.
- `/docs/product/` - Product vision, goals, and user personas.
- `/docs/specs/` - Requirements specifications, implementation plans, and tasks.
- `/docs/conventions/` - Engineering guidelines, coding standards, and shared conventions.

## 2. Format and Style

- **Markdown Format**: Use standard Markdown (`.md`) for all documentation files.
- **Clear Headings**: Use semantic headings (`#`, `##`, `###`) to structure content clearly.
- **Conciseness**: Keep documentation concise and focused. Avoid unnecessary filler.
- **Active Voice**: Write in the active voice for clarity.
- **Diagrams**: Use Mermaid diagrams for architectural and flow illustrations when possible.

## 3. Code Documentation

- **Docstrings**: Use appropriate docstrings/comments for classes, interfaces, and complex functions.
- **Why, not What**: Comments should explain *why* something is done, not *what* it is doing (the code should be self-evident).
- **README Files**: Each major module (e.g., `frontend/`, `backend/`) should contain a `README.md` describing its purpose, how to build/run it, and key commands.

## 4. Updates

- Documentation must be updated alongside any code changes that alter behavior, architecture, or requirements.
- PR reviews should include a check to ensure relevant documentation has been updated.
