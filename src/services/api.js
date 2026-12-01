import apiClient from '../config/axios';

export const storesApi = {
  list: () => apiClient.get('/magasins').then(({ data }) => data),
  create: (data) => apiClient.post('/admin/magasins', data).then(({ data: result }) => result),
  update: (id, data) =>
    apiClient.put(`/admin/magasins/${id}`, data).then(({ data: result }) => result),
  remove: (id) => apiClient.delete(`/admin/magasins/${id}`).then(({ data }) => data),
};

export const toolsApi = {
  list: (params) => apiClient.get('/materiels', { params }).then(({ data }) => data),
  catalogue: (params) => apiClient.get('/materiels/catalogue', { params }).then(({ data }) => data),
  get: (id) => apiClient.get(`/materiels/${id}`).then(({ data }) => data),
  create: (data) => apiClient.post('/materiels', data).then(({ data: result }) => result),
  update: (id, data) => apiClient.put(`/materiels/${id}`, data).then(({ data: result }) => result),
  updateStatus: (id, data) =>
    apiClient
      .patch(`/gestionnaire/materiels/${id}/statut`, data)
      .then(({ data: result }) => result),
  remove: (id) => apiClient.delete(`/materiels/${id}`).then(({ data }) => data),
};

export const usersApi = {
  list: () => apiClient.get('/gestionnaire/utilisateurs').then(({ data }) => data),
  listAll: () => apiClient.get('/admin/users').then(({ data }) => data),
  listManagers: () => apiClient.get('/admin/gestionnaires').then(({ data }) => data),
  create: (data) =>
    apiClient.post('/gestionnaire/utilisateurs', data).then(({ data: result }) => result),
  createManager: (data) =>
    apiClient.post('/admin/gestionnaires', data).then(({ data: result }) => result),
  update: (id, data) =>
    apiClient.put(`/gestionnaire/utilisateurs/${id}`, data).then(({ data: result }) => result),
  updateStatus: (id, isActive) =>
    apiClient.patch(`/admin/users/${id}/status`, { isActive }).then(({ data }) => data),
  assignManager: (id, storeId) =>
    apiClient.put(`/admin/gestionnaires/${id}/affectation`, { storeId }).then(({ data }) => data),
};

export const reservationsApi = {
  mine: (params) =>
    apiClient.get('/reservations/mes-reservations', { params }).then(({ data }) => data),
  all: (params) => apiClient.get('/admin/reservations', { params }).then(({ data }) => data),
  movements: (params) =>
    apiClient.get('/gestionnaire/mouvements', { params }).then(({ data }) => data),
  overdue: () => apiClient.get('/gestionnaire/retards').then(({ data }) => data),
  availability: (params) =>
    apiClient.get('/reservations/disponibilite', { params }).then(({ data }) => data),
  create: (data) => apiClient.post('/reservations', data).then(({ data: result }) => result),
  cancel: (id) => apiClient.patch(`/reservations/${id}/annuler`).then(({ data }) => data),
  checkout: (id) =>
    apiClient.patch(`/gestionnaire/reservations/${id}/remise`).then(({ data }) => data),
  return: (id, data) =>
    apiClient
      .patch(`/gestionnaire/reservations/${id}/retour`, data)
      .then(({ data: result }) => result),
};

export const authApi = {
  login: (credentials) =>
    apiClient.post('/auth/login', credentials, { skipAuth: true }).then(({ data }) => data),
  profile: () => apiClient.get('/auth/profile').then(({ data }) => data),
  updateProfile: (data) => apiClient.put('/auth/profile', data).then(({ data: result }) => result),
};
export const installationApi = {
  getStatus: () => apiClient.get('/installation/status'),
  install: (admin) => apiClient.post('/installation', admin),
};

export default {
  stores: storesApi,
  tools: toolsApi,
  users: usersApi,
  reservations: reservationsApi,
  auth: authApi,
  installation: installationApi,
};
