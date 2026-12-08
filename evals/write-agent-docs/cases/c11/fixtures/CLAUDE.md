# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Python project called `geojson-lint`. It is a Python package that uses a `src/` layout and is configured with `pyproject.toml`. The project uses Hatchling as its build backend.

## Common Commands

### Installation

```bash
# Install the package in editable mode
pip install -e .

# Install with development dependencies
pip install -e ".[dev]"
```

### Testing

```bash
# Run all tests
pytest

# Run a specific test file
pytest tests/test_rules.py

# Run a specific test
pytest tests/test_rules.py::test_unknown_type

# Run tests with verbose output
pytest -v

# Run tests and stop on first failure
pytest -x

# Run tests with coverage
pytest --cov=geojson_lint --cov-report=term-missing
```

### Linting and Formatting

```bash
# Check for lint errors
ruff check .

# Automatically fix lint errors
ruff check --fix .

# Format code
ruff format .

# Run type checking
mypy src/
```

### Building and Publishing

```bash
# Build the package
python -m build

# Upload to PyPI
twine upload dist/*
```

### Git

```bash
git status
git add .
git commit -m "message"
git push
```

## Architecture

The project follows a standard Python package structure:

- `src/geojson_lint/` - Main package source code
  - `__init__.py` - Package initialization
  - `cli.py` - Command-line interface
  - `engine.py` - Engine module
  - `rules.py` - Rules module
  - `report.py` - Report module
- `tests/` - Test suite
  - `data/` - Test data
  - `test_rules.py` - Tests for rules
- `pyproject.toml` - Project configuration
- `README.md` - Project documentation

## Code Style

- Follow PEP 8 guidelines
- Use 4 spaces for indentation
- Maximum line length is 100 characters
- Use type hints for all function signatures
- Write docstrings for all public functions and classes

## Best Practices

- Write clean, maintainable, and well-documented code
- Follow the DRY (Don't Repeat Yourself) principle
- Write tests for all new features and bug fixes
- Keep functions small and focused on a single responsibility
- Handle errors gracefully and provide meaningful error messages
- Use meaningful variable and function names

## Development Workflow

1. Create a new branch for your feature or bug fix
2. Make your changes
3. Write or update tests as needed
4. Run the test suite to ensure all tests pass
5. Run the linter to check for style issues
6. Commit your changes with a descriptive commit message
7. Push your branch and create a pull request
