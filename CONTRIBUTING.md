# Contributing to Tourist Safety System

We love your input! We want to make contributing to the Tourist Safety System as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features
- Becoming a maintainer

## Development Process

We use GitHub to host code, to track issues and feature requests, as well as accept pull requests.

## Pull Requests

Pull requests are the best way to propose changes to the codebase. We actively welcome your pull requests:

1. Fork the repo and create your branch from `main`.
2. If you've added code that should be tested, add tests.
3. If you've changed APIs, update the documentation.
4. Ensure the test suite passes.
5. Make sure your code lints.
6. Issue that pull request!

## Any contributions you make will be under the MIT Software License

In short, when you submit code changes, your submissions are understood to be under the same [MIT License](http://choosealicense.com/licenses/mit/) that covers the project. Feel free to contact the maintainers if that's a concern.

## Report bugs using GitHub's [issue tracker](https://github.com/yourusername/tourist-safety-system/issues)

We use GitHub issues to track public bugs. Report a bug by [opening a new issue](https://github.com/yourusername/tourist-safety-system/issues/new); it's that easy!

## Write bug reports with detail, background, and sample code

**Great Bug Reports** tend to have:

- A quick summary and/or background
- Steps to reproduce
  - Be specific!
  - Give sample code if you can
- What you expected would happen
- What actually happens
- Notes (possibly including why you think this might be happening, or stuff you tried that didn't work)

People *love* thorough bug reports. I'm not even kidding.

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open your browser to `http://localhost:3000`

## Code Style

We use several tools to maintain code quality:

### TypeScript
- Use strict TypeScript configuration
- Provide proper type definitions for all props and functions
- Avoid `any` types whenever possible

### ESLint
- Follow the established ESLint configuration
- Run `npm run lint` before submitting

### Prettier
- Code formatting is handled by Prettier
- Run `npm run format` to format your code

### Component Structure
```typescript
// Good component structure
interface ComponentProps {
  prop1: string;
  prop2?: number;
}

const Component: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // Component logic here
  return (
    <div>
      {/* JSX here */}
    </div>
  );
};

export default Component;
```

## Commit Messages

We follow the [Conventional Commits](https://conventionalcommits.org/) specification:

- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for formatting changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

Examples:
```
feat: add real-time emergency alerts
fix: resolve safety score calculation bug
docs: update installation instructions
```

## Testing

- Write unit tests for utility functions
- Write integration tests for components
- Ensure all tests pass before submitting PR
- Aim for good test coverage on new features

## Feature Requests

We use GitHub issues to track feature requests. Please provide:

- Clear description of the feature
- Use case and motivation
- Possible implementation approach
- Screenshots or mockups if applicable

## Code of Conduct

### Our Pledge

We are committed to making participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

Examples of behavior that contributes to creating a positive environment include:

- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

### Enforcement

Project maintainers are responsible for clarifying the standards of acceptable behavior and are expected to take appropriate and fair corrective action in response to any instances of unacceptable behavior.

## Getting Help

- Join our [Discord community](https://discord.gg/yourinvite)
- Check existing [GitHub issues](https://github.com/yourusername/tourist-safety-system/issues)
- Email us at [support@yourdomain.com](mailto:support@yourdomain.com)

## Project Structure

When contributing, please follow our established project structure:

```
src/
├── components/     # Reusable UI components
├── contexts/       # React context providers
├── routes/         # Routing configuration
├── utils/          # Utility functions
├── types/          # TypeScript type definitions
└── hooks/          # Custom React hooks
```

## Security

If you discover a security vulnerability, please send an email to [security@yourdomain.com](mailto:security@yourdomain.com). All security vulnerabilities will be promptly addressed.

## Questions?

Don't hesitate to ask questions! Create an issue with the `question` label or reach out to us directly.

Thank you for contributing to Tourist Safety System! 🛡️