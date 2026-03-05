import styled from '@emotion/styled';

export const GridContainer = styled.div`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: 14px;
  box-shadow: var(--shadow-sm);
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 8px;
    border-radius: 12px;
  }

  @media (max-width: 480px) {
    padding: 6px;
    border-radius: 10px;
  }

  @media (max-width: 375px) {
    padding: 4px;
  }
`;

export const WeekDaysRow = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;
  margin-bottom: 10px;

  @media (max-width: 768px) {
    gap: 4px;
    margin-bottom: 6px;
  }

  @media (max-width: 480px) {
    display: none;
  }

  @media (max-width: 375px) {
    display: none;
  }
`;

export const WeekDay = styled.div`
  text-align: center;
  font-weight: 700;
  font-size: 12px;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 8px 0;
  min-width: 0;

  @media (max-width: 768px) {
    font-size: 10px;
    padding: 4px 0;
    letter-spacing: 0.04em;
  }

  @media (max-width: 480px) {
    font-size: 9px;
    padding: 3px 0;
  }

  @media (max-width: 375px) {
    font-size: 8px;
    padding: 2px 0;
    letter-spacing: 0.02em;
  }
`;

export const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 10px;

  .empty-cell {
    display: block;
  }

  @media (max-width: 768px) {
    gap: 4px;
  }

  @media (max-width: 480px) {
    gap: 6px;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));

    .empty-cell {
      display: none;
    }
  }

  @media (max-width: 375px) {
    gap: 6px;
    grid-template-columns: repeat(auto-fill, minmax(95px, 1fr));

    .empty-cell {
      display: none;
    }
  }
`;
