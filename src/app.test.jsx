// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { AuthProvider } from './contexts/AuthContext';

const mocks = vi.hoisted(() => ({
  storesList: vi.fn(),
  catalog: vi.fn(),
  reservationsMine: vi.fn(),
  reservationAvailability: vi.fn(),
  reservationCreate: vi.fn(),
  authenticate: vi.fn(),
}));

vi.mock('./services/api', () => ({
  storesApi: { list: mocks.storesList },
  toolsApi: { catalogue: mocks.catalog, list: vi.fn() },
  usersApi: { list: vi.fn(), listAll: vi.fn(), listManagers: vi.fn() },
  reservationsApi: {
    mine: mocks.reservationsMine,
    all: vi.fn(),
    movements: vi.fn(),
    overdue: vi.fn(),
    availability: mocks.reservationAvailability,
    create: mocks.reservationCreate,
    cancel: vi.fn(),
    checkout: vi.fn(),
    return: vi.fn(),
  },
  authApi: { login: vi.fn(), profile: vi.fn(), updateProfile: vi.fn() },
}));

vi.mock('./services/auth', () => ({
  authenticate: mocks.authenticate,
  normalizeRole: vi.fn((role) => role || 'user'),
  roleDestinations: { admin: '/admin', manager: '/manager', user: '/dashboard' },
}));

function renderApp(path, user) {
  localStorage.setItem('accessToken', 'test-token');
  localStorage.setItem('toolshare:user', JSON.stringify(user));
  window.history.replaceState({}, '', path);
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </QueryClientProvider>
  );
}

function renderLoginPage() {
  window.history.replaceState({}, '', '/login');
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </QueryClientProvider>
  );
}

function fillLoginForm() {
  fireEvent.change(screen.getByLabelText('Adresse e-mail'), {
    target: { value: 'aya@example.com' },
  });
  fireEvent.change(screen.getByLabelText('Mot de passe'), {
    target: { value: 'secure-password' },
  });
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  vi.clearAllMocks();
});

afterEach(() => {
  cleanup();
  window.history.replaceState({}, '', '/');
});

describe('login form', () => {
  it('submits entered credentials and navigates to the user workspace', async () => {
    mocks.storesList.mockResolvedValueOnce([]);
    mocks.reservationsMine.mockResolvedValueOnce([]);
    mocks.authenticate.mockResolvedValueOnce({
      user: { firstName: 'Aya', role: 'user' },
      role: 'user',
      destination: '/dashboard',
    });
    renderLoginPage();

    fillLoginForm();
    fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

    expect(mocks.authenticate).toHaveBeenCalledWith({
      email: 'aya@example.com',
      password: 'secure-password',
    });
    expect(await screen.findByRole('heading', { name: 'Votre espace' })).toBeInTheDocument();
  });

  it('shows an authentication error and clears it when the form changes', async () => {
    mocks.authenticate.mockRejectedValueOnce({
      response: { data: { message: 'Adresse e-mail ou mot de passe invalide.' } },
    });
    renderLoginPage();

    fillLoginForm();
    fireEvent.click(screen.getByRole('button', { name: /se connecter/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Adresse e-mail ou mot de passe invalide.'
    );
    fireEvent.change(screen.getByLabelText('Adresse e-mail'), {
      target: { value: 'new@example.com' },
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('toggles password visibility', () => {
    renderLoginPage();
    const password = screen.getByLabelText('Mot de passe');

    expect(password).toHaveAttribute('type', 'password');
    fireEvent.click(screen.getByRole('button', { name: 'Afficher le mot de passe' }));
    expect(password).toHaveAttribute('type', 'text');
    fireEvent.click(screen.getByRole('button', { name: 'Masquer le mot de passe' }));
    expect(password).toHaveAttribute('type', 'password');
  });
});

describe('role-based application routes', () => {
  it('shows an access-denied page when a client opens the admin space', async () => {
    renderApp('/admin', { firstName: 'Aya', role: 'user' });

    expect(await screen.findByText('Vous n’avez pas accès à cet espace.')).toBeInTheDocument();
  });

  it('renders the authenticated client catalog from the backend API', async () => {
    mocks.catalog.mockResolvedValue([
      {
        _id: 'equipment-1',
        name: 'Perceuse',
        reference: 'TOOL-1',
        description: 'Perceuse professionnelle',
        storeId: { _id: 'store-1', name: 'Safi' },
      },
    ]);
    mocks.storesList.mockResolvedValue([{ _id: 'store-1', name: 'Safi', code: 'SAF' }]);

    renderApp('/catalog', { firstName: 'Aya', role: 'user' });

    expect(await screen.findByText('Perceuse')).toBeInTheDocument();
    expect(mocks.catalog).toHaveBeenCalledWith({});
  });

  it('shows an availability conflict and does not create a reservation', async () => {
    mocks.catalog.mockResolvedValue([
      {
        _id: 'equipment-1',
        name: 'Perceuse',
        reference: 'TOOL-1',
        storeId: { _id: 'store-1', name: 'Safi' },
      },
    ]);
    mocks.storesList.mockResolvedValue([{ _id: 'store-1', name: 'Safi', code: 'SAF' }]);
    mocks.reservationAvailability.mockResolvedValue({ available: false });

    renderApp('/catalog', { firstName: 'Aya', role: 'user' });
    fireEvent.click(await screen.findByRole('button', { name: 'Réserver' }));
    fireEvent.change(screen.getByLabelText('Date et heure de début'), {
      target: { value: '2030-01-01T10:00' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Vérifier et confirmer' }));

    expect(
      await screen.findByText('Ce matériel n’est pas disponible sur le créneau demandé.')
    ).toBeInTheDocument();
    await waitFor(() => expect(mocks.reservationAvailability).toHaveBeenCalledOnce());
    expect(mocks.reservationCreate).not.toHaveBeenCalled();
  });
});
