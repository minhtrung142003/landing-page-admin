import React from 'react';
import { Stack } from '@mui/material';
import { styled, keyframes } from '@mui/system';

const blink = keyframes`
  0% { opacity: 1; }
  50% { opacity: 0.2; }
  100% { opacity: 1; }
`;

const Dot = styled(Stack)<{ $blink?: boolean }>(({ $blink }) => ({
  height: 10,
  width: 10,
  borderRadius: '50%',
  backgroundColor: 'red',
  animation: $blink ? `${blink} 2s infinite ease-in-out` : 'none',
}));

export interface DotElementProps {
  blink?: boolean;
  color?: string;
  size?: number;
}

export const DotElement: React.FC<DotElementProps> = ({ blink = false, color = 'red', size = 10 }) => {
  return <Dot $blink={blink} sx={{ backgroundColor: color, height: size, width: size }} />;
};
