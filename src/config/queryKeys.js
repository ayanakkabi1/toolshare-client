const createResourceKeys = (resource) => ({
  all: [resource],
  lists: () => [resource, 'list'],
  list: (filters = {}) => [resource, 'list', filters],
  details: () => [resource, 'detail'],
  detail: (id) => [resource, 'detail', id],
});

export const queryKeys = {
  stores: createResourceKeys('stores'),
  tools: createResourceKeys('tools'),
  reservations: {
    ...createResourceKeys('reservations'),
    movements: () => ['reservations', 'movements'],
    overdue: () => ['reservations', 'overdue'],
  },
  users: {
    ...createResourceKeys('users'),
    managers: () => ['users', 'managers'],
  },
};

export default queryKeys;
