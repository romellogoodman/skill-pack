# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Python web application. It is built with Flask, a lightweight WSGI web application framework. The application follows a standard Flask project layout and uses common Python best practices. The codebase is organized into modules to promote separation of concerns and maintainability.

## Development Commands

### Setup

```bash
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### Running the Application

```bash
export FLASK_APP=app.py
flask run
```

The application will be available at http://localhost:5000.

### Running Tests

```bash
python -m unittest discover
```

To run a single test file:

```bash
python -m unittest tests/test_app.py
```

### Linting

```bash
flake8 .
```

## Architecture

The application follows the Model-View-Controller (MVC) pattern:

- **Models** define the data structures and database schema
- **Views** handle HTTP requests and return responses
- **Templates** render HTML using the Jinja2 templating engine

The database is SQLite in development. SQLAlchemy is used as the ORM.

## Code Style Guidelines

- Follow PEP 8 for all Python code
- Use 4 spaces for indentation, never tabs
- Limit lines to 79 characters
- Use snake_case for functions and variables
- Use PascalCase for class names
- Use UPPER_SNAKE_CASE for constants
- Use double quotes for strings
- Add a docstring to every public module, class and function
- Use type hints for all function signatures
- Imports are grouped: standard library, third party, local, separated by a blank line
- Prefer f-strings over `.format()` and `%` formatting
- Avoid wildcard imports
- Keep functions small and focused on a single responsibility
- Prefer list comprehensions over `map` and `filter` where readable

## Error Handling

- Use specific exception types rather than bare `except:` clauses
- Log errors with the `logging` module instead of `print`
- Return appropriate HTTP status codes from views
- Validate all user input before processing

## Testing Guidelines

- Write unit tests for all new functionality
- Test files are named `test_*.py`
- Use descriptive test method names that explain what is being tested
- Aim for high code coverage
- Mock external services in tests
- Each test should be independent and not rely on the state left by another test

## Security Best Practices

- Never commit secrets or credentials to the repository
- Use environment variables for configuration
- Sanitize all user input to prevent injection attacks
- Use parameterized queries
- Keep dependencies up to date

## Git Workflow

- Create feature branches from `main`
- Write clear, descriptive commit messages
- Keep commits small and focused
- Open a pull request for all changes
- Ensure all tests pass before merging

## Important Notes

- Always run the tests before committing changes
- Update the documentation when adding new features
- Follow the existing code patterns and conventions in the codebase
- Ask for clarification if requirements are unclear
- Do what has been asked; nothing more, nothing less
