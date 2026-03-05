import React, { useMemo, useState } from 'react';
import { LoginDto, RegisterDto } from '../../types';
import {
  AuthPage,
  Card,
  Header,
  Title,
  Subtitle,
  Form,
  Input,
  SubmitButton,
  ToggleButton,
  ErrorText
} from './Auth.styles';

interface AuthFormProps {
  onLogin: (dto: LoginDto) => Promise<void>;
  onRegister: (dto: RegisterDto) => Promise<void>;
}

export const AuthForm: React.FC<AuthFormProps> = ({ onLogin, onRegister }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const title = useMemo(() => (mode === 'login' ? 'Welcome back' : 'Create account'), [mode]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Email and password are required');
      return;
    }

    if (mode === 'register' && !name.trim()) {
      setError('Name is required');
      return;
    }

    if (mode === 'register' && password.trim().length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    try {
      setIsSubmitting(true);

      if (mode === 'login') {
        await onLogin({ email: email.trim(), password: password.trim() });
      } else {
        await onRegister({
          name: name.trim(),
          email: email.trim(),
          password: password.trim()
        });
      }
    } catch {
      setError(mode === 'login' ? 'Invalid email or password' : 'Failed to register account');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthPage>
      <Card>
        <Header>
          <Title>Chronify</Title>
          <Subtitle>{title}</Subtitle>
        </Header>
        <Form onSubmit={handleSubmit}>
          {mode === 'register' && (
            <Input
              type="text"
              placeholder="Name"
              value={name}
              onChange={event => setName(event.target.value)}
            />
          )}
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={event => setEmail(event.target.value)}
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={event => setPassword(event.target.value)}
          />
          {error && <ErrorText>{error}</ErrorText>}
          <SubmitButton type="submit" disabled={isSubmitting}>
            {mode === 'login' ? 'Sign in' : 'Sign up'}
          </SubmitButton>
        </Form>
        <ToggleButton type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'No account? Create one' : 'Already have an account? Sign in'}
        </ToggleButton>
      </Card>
    </AuthPage>
  );
};
