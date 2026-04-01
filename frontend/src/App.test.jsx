import { render, screen } from '@testing-library/react';

describe('Basic Test setup', () => {
  it('should run tests correctly', () => {
    expect(true).toBe(true);
  });

  it('renders a React element', () => {
    render(<div>Hello World from Vitest!</div>);
    expect(screen.getByText('Hello World from Vitest!')).toBeInTheDocument();
  });
});
