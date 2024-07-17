import { describe, expect, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { fn } from '@vitest/spy';
import GButton from './GButton';

describe('CsButton', () => {
  test('renders button with correct text', () => {
    render(<GButton>Hello</GButton>);
    const buttonElement = screen.getByRole('button');
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveTextContent('Hello');
  });

  test('renders button with correct text', () => {
    render(<GButton>Hello</GButton>);
    const buttonElement = screen.getByRole('button');
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveTextContent('Hello');
  });

  test('calls onClick handler when button is clicked', () => {
    const handleClick = fn();
    render(<GButton onClick={handleClick}>Click me</GButton>);
    const buttonElement = screen.getByRole('button');

    fireEvent.click(buttonElement);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
