import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';

import { firebaseSignIn, firebaseSignUp } from '../firebase/AuthService';
import LoginPage from './login/LoginPage';
import SignUp from './signup/SignUp';
import './styles.css';

type View = 'login' | 'signup';
const handleLogin = async ({ email, password }: { email: string; password: string }) => {
  try {
    await firebaseSignIn({ email, password });
  } catch {
    throw new Error('Incorrect email or password.');
  }
};

const handleSignup = async ({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) => {
  try {
    await firebaseSignUp({ email, password, displayName: name });
  } catch {
    throw new Error('Could not sign up. Please try again.');
  }
};

const App = () => {
  const [view, setView] = useState<View>('login');

  if (view === 'signup') {
    return <SignUp onSignup={handleSignup} onGoLogin={() => setView('login')} />;
  }

  return <LoginPage onLogin={handleLogin} onGoSignup={() => setView('signup')} />;
};

const container = document.querySelector('#app');
if (!container) {
  throw new Error('Container not found');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Change name for index.ts
// Change to react tsx from .html file, react hook form. Use react tanstack form
// add helpers or util file
// Restructure file 

// Reset password page, forgot password page -> use built in function from firebase
// AuthProvider, [empty dashboard when sigining in you can see the email]
// Feature to folder structure for different pages and components [read documentation]

// add types
 