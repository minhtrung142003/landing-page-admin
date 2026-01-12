import { Tooltip, TooltipProps } from '@mui/material';
import React, { ReactElement } from 'react';

export interface TooltipOnHoverElementProps extends Partial<Omit<TooltipProps, 'content'>> {
  openTest?: boolean;
  content: ReactElement | string;
}

export const TooltipOnHoverElement: React.FC<TooltipOnHoverElementProps> = ({
  openTest = false,
  placement = 'top',
  content,
  children,
  onOpen,
  onClose,
  ...rest
}) => {
  return (
    <Tooltip
      PopperProps={{ disablePortal: false }}
      placement={placement}
      onClose={onClose}
      onOpen={onOpen}
      title={content}
      {...(openTest && {
        disableHoverListener: openTest,
        open: openTest,
      })}
      sx={{ zIndex: 100 }}
      {...rest}
    >
      <span>{children}</span>
    </Tooltip>
  );
};
