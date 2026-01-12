import { Avatar, AvatarProps } from '@mui/material';
import React from 'react';

export interface AvatarElementProps extends AvatarProps {
  url?: string;
}

export const AvatarElement: React.FC<AvatarElementProps> = ({ url, onClick, sx = {}, ...rest }) => {
  if (onClick) sx = { ...sx, cursor: 'pointer' };

  return <Avatar {...rest} src={url || '/images/user-default.png'} onClick={onClick} sx={{ ...sx }} />;
};
