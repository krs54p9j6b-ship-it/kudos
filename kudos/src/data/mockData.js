// Mock user data
export const mockUsers = [
  { id: 1, name: 'Alice Johnson', department: 'Engineering' },
  { id: 2, name: 'Bob Smith', department: 'Product' },
  { id: 3, name: 'Carol Williams', department: 'Design' },
  { id: 4, name: 'David Brown', department: 'Engineering' },
  { id: 5, name: 'Emma Davis', department: 'Marketing' },
  { id: 6, name: 'Frank Miller', department: 'Sales' },
  { id: 7, name: 'Grace Lee', department: 'HR' },
  { id: 8, name: 'Henry Wilson', department: 'Finance' },
];

// Get all users except the current user
export const getOtherUsers = (currentUserId) => {
  return mockUsers.filter(user => user.id !== currentUserId);
};

// Get current user (simulated - in real app, would come from auth)
export const getCurrentUser = () => {
  return mockUsers[0]; // Simulate logged-in user
};

// Storage key for kudos in localStorage
const KUDOS_STORAGE_KEY = 'app_kudos';

// Initialize storage with default kudos if empty
export const initializeStorage = () => {
  if (!localStorage.getItem(KUDOS_STORAGE_KEY)) {
    const defaultKudos = [
      {
        id: 1,
        fromUser: mockUsers[1],
        toUser: mockUsers[0],
        message: 'Amazing work on the new dashboard redesign! Your attention to detail is impressive.',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 2,
        fromUser: mockUsers[2],
        toUser: mockUsers[3],
        message: 'Thank you for mentoring me on React best practices. Really helpful!',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 3,
        fromUser: mockUsers[4],
        toUser: mockUsers[1],
        message: 'Your presentation at the team meeting was fantastic. Great communication!',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      },
    ];
    localStorage.setItem(KUDOS_STORAGE_KEY, JSON.stringify(defaultKudos));
  }
};

// Get all kudos
export const getAllKudos = () => {
  const kudos = localStorage.getItem(KUDOS_STORAGE_KEY);
  return kudos ? JSON.parse(kudos) : [];
};

// Add new kudo
export const addKudo = (fromUser, toUser, message) => {
  const kudos = getAllKudos();
  const newKudo = {
    id: Math.max(...kudos.map(k => k.id), 0) + 1,
    fromUser,
    toUser,
    message,
    timestamp: new Date().toISOString(),
  };
  kudos.unshift(newKudo); // Add to beginning for reverse chronological order
  localStorage.setItem(KUDOS_STORAGE_KEY, JSON.stringify(kudos));
  return newKudo;
};
