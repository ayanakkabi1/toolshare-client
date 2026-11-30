// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AxiosError } from 'axios';
import apiClient from './axios';

function rejectWithStatus(status) {
  apiClient.defaults.adapter = (config) =>
    Promise.reject(
      new AxiosError('Request failed', 'ERR_BAD_REQUEST', config, null, {
        status,
        statusText: 'Request failed',
        headers: {},
        config,
        data: {},
      })
    );
}

afterEach(() => {
  delete apiClient.defaults.adapter;
  localStorage.clear();
  sessionStorage.clear();
});

describe('API authentication errors', () => {
  it('clears the session and emits an expiration event for a protected 401', async () => {
    localStorage.setItem('accessToken', 'expired-token');
    localStorage.setItem('toolshare:user', JSON.stringify({ role: 'user' }));
    const onExpired = vi.fn();
    window.addEventListener('toolshare:session-expired', onExpired);
    rejectWithStatus(401);

    await expect(apiClient.get('/profile')).rejects.toMatchObject({ response: { status: 401 } });

    expect(localStorage.getItem('accessToken')).toBeNull();
    expect(localStorage.getItem('toolshare:user')).toBeNull();
    expect(onExpired).toHaveBeenCalledOnce();
    window.removeEventListener('toolshare:session-expired', onExpired);
  });

  it('does not clear the current session after an unauthenticated login 401', async () => {
    localStorage.setItem('accessToken', 'existing-token');
    const onExpired = vi.fn();
    window.addEventListener('toolshare:session-expired', onExpired);
    rejectWithStatus(401);

    await expect(apiClient.post('/auth/login', {}, { skipAuth: true })).rejects.toMatchObject({
      response: { status: 401 },
    });

    expect(localStorage.getItem('accessToken')).toBe('existing-token');
    expect(onExpired).not.toHaveBeenCalled();
    window.removeEventListener('toolshare:session-expired', onExpired);
  });

  it('emits an access-denied event for a 403 without clearing the session', async () => {
    localStorage.setItem('accessToken', 'valid-token');
    const onDenied = vi.fn();
    window.addEventListener('toolshare:access-forbidden', onDenied);
    rejectWithStatus(403);

    await expect(apiClient.get('/admin')).rejects.toMatchObject({ response: { status: 403 } });

    expect(localStorage.getItem('accessToken')).toBe('valid-token');
    expect(onDenied).toHaveBeenCalledOnce();
    window.removeEventListener('toolshare:access-forbidden', onDenied);
  });
});
