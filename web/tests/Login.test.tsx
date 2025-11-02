import { render, screen } from '@testing-library/react';
import React from 'react';
import Login from '../src/components/Login';

describe('Login component', () => {
  it('renders inputs and button', () => {
    render(<Login />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
  });
});