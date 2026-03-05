import styled from '@emotion/styled';

export const AuthPage = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
  padding: 24px;

  @media (max-width: 768px) {
    padding: 16px;
  }

  @media (max-width: 480px) {
    padding: 12px;
  }

  @media (max-width: 375px) {
    padding: 10px;
  }
`;

export const Card = styled.div`
  width: 100%;
  max-width: 420px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 18px;
  box-shadow: var(--shadow-md);
  padding: 28px;

  @media (max-width: 768px) {
    padding: 24px;
    border-radius: 14px;
  }

  @media (max-width: 480px) {
    padding: 20px;
    max-width: 100%;
  }

  @media (max-width: 375px) {
    padding: 16px;
    border-radius: 12px;
  }
`;

export const Header = styled.div`
  margin-bottom: 20px;
`;

export const Title = styled.h1`
  font-size: 28px;
  color: var(--text-primary);
  margin: 0 0 8px;
`;

export const Subtitle = styled.p`
  margin: 0;
  color: var(--text-secondary);
  font-size: 14px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const Input = styled.input`
  width: 100%;
  border: 1px solid var(--border);
  background: var(--surface-alt);
  color: var(--text-primary);
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 14px;
  touch-action: manipulation;

  &:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }


  @media (max-width: 375px) {
    padding: 12px;
    min-height: 44px;
  }
  @media (max-width: 768px) {
    padding: 14px;
    font-size: 16px;
    min-height: 48px;
  }
`;

export const SubmitButton = styled.button`
  margin-top: 4px;
  border: 0;
  border-radius: 10px;
  padding: 12px 16px;
  background: var(--accent);
  color: #fff;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  touch-action: manipulation;

  &:hover {
    filter: brightness(1.05);
  }

  &:active {
    transform: scale(0.98);
  }


  @media (max-width: 375px) {
    padding: 12px 14px;
    min-height: 44px;
    font-size: 15px;
  }
  @media (max-width: 768px) {
    padding: 14px 16px;
    min-height: 48px;
    font-size: 16px;
  }
`;

export const ToggleButton = styled.button`
  margin-top: 14px;
  border: 0;
  background: transparent;
  color: var(--accent);
  font-weight: 600;
  cursor: pointer;
`;

export const ErrorText = styled.p`
  margin: 2px 0 0;
  color: #ff6b6b;
  font-size: 13px;
`;
