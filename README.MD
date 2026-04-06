# Playwright E2E Testing Project

A comprehensive end-to-end testing suite using Playwright with TypeScript, ESLint, and Prettier for code quality and consistency.

## Overview

This project provides a structured setup for writing and running automated E2E tests across multiple browsers (Chromium, Firefox, WebKit) using Playwright. The project enforces strict coding standards through TypeScript, ESLint, and Prettier to ensure consistency across all collaborators.

## Libraries

- **@playwright/test** (^1.59.0) - End-to-end testing framework supporting multiple browsers
- **typescript** (^6.0.2) - Provides static typing for JavaScript
- **eslint** (^10.1.0) - Linting tool for identifying code quality issues
- **@eslint/js** (^10.0.1) - ESLint configuration for JavaScript
- **typescript-eslint** (^8.58.0) - TypeScript support for ESLint
- **prettier** (^3.8.1) - Code formatter for consistent styling
- **eslint-config-prettier** (^10.1.8) - Disables ESLint rules that conflict with Prettier
- **@types/node** (^25.5.0) - TypeScript definitions for Node.js
- **globals** (^17.4.0) - Global object definitions for ESLint
- **jiti** (^2.6.1) - Runtime TypeScript loader for configuration files
- **zod** - Schema validation library for environment variables
- **faker** - Faker is a library for generating data

## Test scenarios

- **ui** - Front end tests
  - **admin** - tests specific to the admin role
    - **createDeleteProject** -
    - **editProject** -
    - **filter** -
  - **user** - tests specific to the regular user role
    - **editProject** -
    - **filter** -
  - **auth** - test for authentication
- **api** - API tests

## Manual testing consideration

•⁠ ⁠⁠Decided that the interaction between regular/admin users should be best tested manually as setting it requires interactions between 2 users of those roles

## Scripts

Run scripts using `pnpm`:

- **`pnpm test:ci`** - Run all tests in CI mode (single worker, 2 retries on failures)
- **`pnpm test:ui`** - Run tests in interactive UI mode with debug capabilities
- **`pnpm lint`** - Run ESLint to check and report code quality issues
- **`pnpm typecheck`** - Run TypeScript compiler to check types without emitting code

## Environment Setup

This project uses environment variables for configuration, validated with Zod. To run the test suite, you need to create a `.env` file in the project root.

### .env Configuration

1. **Create a `.env` file** from the sample:

   ```bash
   cp .env.sample .env
   ```

2. **Update the variables** in your `.env` file with actual values:
   See [`.env.sample`](.env.sample) for the template.

3. **Important:** The `.env` file is git-ignored and should never be committed to the repository.

## Project Setup

### Prerequisites

- **Node.js** (LTS version or newer)
- **pnpm** (package manager)

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd playwright
   ```

2. **Install pnpm** (if not already installed):

   ```bash
   npm install -g pnpm
   ```

3. **Install project dependencies:**

   ```bash
   pnpm install
   ```

4. **Install Playwright browsers:**

   ```bash
   pnpm exec playwright install --with-deps
   ```

5. **Create environment configuration:**

   See the [Environment Setup](#environment-setup) section to configure your `.env` file with required credentials and settings.

### Configuration Files

- **`playwright.config.ts`** - Playwright test configuration (test directory, browsers, reporters, etc.)
- **`tsconfig.json`** - TypeScript compiler options (strict mode enabled, ESNext target)
- **`eslint.config.mts`** - ESLint rules and configuration
- **`.prettierrc.json`** - Code formatting rules (semicolons, trailing commas, print width: 120)
- **`tests/`** - Directory containing all test files

## CI/CD Process

The project includes an automated CI/CD pipeline via GitHub Actions (`.github/workflows/ci.yml`):

### Pipeline Stages

1. **Checkout** - Retrieves the repository code
2. **Setup Node.js** - Installs the latest LTS version of Node.js
3. **Install pnpm** - Installs pnpm globally
4. **Install dependencies** - Runs `pnpm install` to set up project dependencies
5. **Type check** - Runs `pnpm typecheck` to verify TypeScript types
6. **Lint** - Runs `pnpm lint` to check code quality with ESLint
7. **Run tests** - Runs `pnpm test:ci` to execute all tests with:
   - Single worker (no parallelization)
   - 2 automatic retries on CI failures
   - HTML reporter for test results
   - Trace collection on first retry for debugging

### Triggers

- Automatically runs on **push** to `main` or `master` branches
- Automatically runs on **pull requests** to `main` or `master` branches
- Timeout: 60 minutes per workflow run

### Artifacts

- Test reports are uploaded as artifacts with a 30-day retention period
- Reports can be accessed from the GitHub Actions run summary

## VS Code Configuration

The project includes VS Code workspace settings (`.vscode/`) to enforce best practices:

### Recommended Extensions

- **Prettier - Code formatter** (`esbenp.prettier-vscode`) - Automatic code formatting
- **ESLint** (`dbaeumer.vscode-eslint`) - Real-time linting feedback

### Workspace Settings

- **Format on Save** - Automatically formats code when you save a file
- **Code Actions on Save** - Automatically fixes ESLint violations and other issues when saving
- **Prettier as Default Formatter** - Uses Prettier for all file formatting
- **ESLint Flat Config** - Enables ESLint's new flat configuration format

### Why This Setup?

This configuration ensures:

- **Consistency** - All code is automatically formatted according to the same rules
- **Quality** - ESLint catches potential issues before code review
- **Collaboration** - Team members don't need to manually fix formatting or linting issues
- **Developer Experience** - Developers get immediate feedback and automatic fixes on save
- **Zero Configuration** - New team members have a consistent development environment without manual setup
