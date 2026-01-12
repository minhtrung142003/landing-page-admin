import { Link, LinkProps, SxProps, Theme } from '@mui/material';
import React from 'react';

export interface LinkElementProps extends LinkProps {
  onClick?: () => void;
  sx?: SxProps<Theme>;
}

export const LinkElement: React.FC<LinkElementProps> = ({ onClick, sx = {}, ...rest }) => {
  return (
    <Link
      target="_blank"
      rel="noopener"
      sx={{ textDecoration: 'none', color: 'unset', ...sx }}
      onClick={(event: any) => {
        if (onClick) {
          event.preventDefault();
          onClick();
        }
      }}
      {...rest}
    />
  );
};
