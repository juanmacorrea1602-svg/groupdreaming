
'use client';

// In a real app, this would be wired to Firebase Auth.
// For this mock, we'll just use localStorage.

// Sign up with email and password
export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Basic validation
  if (!email || !password || !displayName) {
    throw new Error("Todos los campos son requeridos.");
  }
  
  // In a real app, you would call createUserWithEmailAndPassword here.
  // For now, we just simulate success.
  
  localStorage.setItem('isAuthenticated', 'true');
  
  return {
    user: {
      uid: `mock-uid-${Date.now()}`,
      email,
      displayName,
    }
  };
};

// Sign in with email and password
export const signInWithEmail = async (email: string, password: string) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  if (email === 'error@test.com') {
      throw new Error("Usuario o contraseña incorrectos.");
  }
  
  // In a real app, you would call signInWithEmailAndPassword here.
  // For now, we just simulate success.
  
  localStorage.setItem('isAuthenticated', 'true');
  
  return {
    user: {
      uid: `mock-uid-${Date.now()}`,
      email,
      displayName: 'Usuario Mock',
    }
  };
};

// Sign out
export const signOutUser = async () => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // In a real app, you would call signOut(auth) here.
  localStorage.removeItem('isAuthenticated');
};
