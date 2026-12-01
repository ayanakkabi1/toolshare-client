// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthProvider, useAuth } from './AuthContext';

vi.mock('../services/auth', async (importOriginal) => ({
  ...(await importOriginal()),
  authenticate: vi.fn(),
}));

import { authenticate } from '../services/auth';

function AuthProbe() {
  const { user, role, login, logout } = useAuth();

  return (
    <>
      <output>{user ? `${role}:${user.firstName}` : 'signed out'}</output>
      <button onClick={() => login({ email: 'aya@example.com', password: 'password' })}>
        Sign in
      </button>
      <button onClick={logout}>Sign out</button>
    </>
  );
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  vi.clearAllMocks();
});

afterEach(() => cleanup());

describe('AuthProvider', () => {
  it('restores the user and role from a stored session', () => {
    localStorage.setItem('accessToken', 'signed-token');
    localStorage.setItem('toolshare:user', JSON.stringify({ firstName: 'Aya', role: 'manager' }));

    render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>
    );

    expect(screen.getByText('manager:Aya')).toBeTruthy();
  });

  it('exposes login state and clears the stored session on logout', async () => {
    authenticate.mockResolvedValue({
      token: 'signed-token',
      role: 'user',
      user: { firstName: 'Aya', role: 'user' },
      destination: '/dashboard',
    });

    render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>
    );

    fireEvent.click(screen.getByText('Sign in'));
    await waitFor(() => expect(screen.getByText('user:Aya')).toBeTruthy());
    fireEvent.click(screen.getByText('Sign out'));

    expect(screen.getByText('signed out')).toBeTruthy();
    expect(localStorage.getItem('accessToken')).toBeNull();
    expect(localStorage.getItem('toolshare:user')).toBeNull();
    expect(sessionStorage.getItem('toolshare:redirect')).toBeNull();
  });

  it('clears the stored session when the session-expired event is emitted', async () => {
    localStorage.setItem('accessToken', 'expired-token');
    localStorage.setItem('toolshare:user', JSON.stringify({ firstName: 'Aya', role: 'user' }));
    sessionStorage.setItem('toolshare:redirect', '/dashboard');

    render(
      <AuthProvider>
        <AuthProbe />
      </AuthProvider>
    );

    expect(screen.getByText('user:Aya')).toBeTruthy();
    fireEvent(window, new Event('toolshare:session-expired'));

    await waitFor(() => expect(screen.getByText('signed out')).toBeTruthy());
    expect(localStorage.getItem('accessToken')).toBeNull();
    expect(localStorage.getItem('toolshare:user')).toBeNull();
    expect(sessionStorage.getItem('toolshare:redirect')).toBeNull();
  });
});
