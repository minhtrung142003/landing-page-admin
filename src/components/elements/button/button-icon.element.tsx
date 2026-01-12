import { Button, ButtonProps } from '@mui/material';
import { STYLE } from '../../../common/constant';
import React from 'react';
import { LoadingComponent } from '../../loading/loading.component';
import { IconElement } from '../icon/icon.element';
import { LOADING_COLOR_BY_VARIANT } from '../../loading/loading.constant';
import { IconImageElement } from '../icon/icon-image.element';

export interface ButtonIconElementProps extends ButtonProps {
  icon?: string;
  src?: string;
}

export const ButtonIconElement: React.FC<ButtonIconElementProps> = ({
  loading,
  variant = 'outlined',
  icon,
  src,
  color,
  ...rest
}) => {
  if ((icon && src) || (!icon && !src)) throw Error('Vui lòng sử dụng 1 trong 2 icon | src');

  return (
    <Button
      {...rest}
      color={color}
      variant={variant}
      sx={{
        fontSize: 15,
        textTransform: 'none',
        borderRadius: STYLE.BORDER_RADIUS_ELEMENT,
        width: STYLE.HEIGHT_DEFAULT_TEXT_FIELD_BUTTON,
        minWidth: 'unset',
        '& > .MuiButton-endIcon': {
          margin: 0,
        },
        ...rest.sx,
      }}
    >
      {loading ? (
        <LoadingComponent
          color={color ? `${color}.main` : LOADING_COLOR_BY_VARIANT[variant]}
          size="small"
          sx={{ minHeight: '24.5px' }}
        />
      ) : icon ? (
        <IconElement icon={icon} />
      ) : (
        <IconImageElement src={src!} disabled={rest.disabled} />
      )}
    </Button>
  );
};
