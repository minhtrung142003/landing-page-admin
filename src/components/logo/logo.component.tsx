import React from 'react';
import { useNavigate } from 'react-router-dom';
import { STYLE } from '../../common/constant';
import { ImageElement } from '../elements/image/image.element';
import { LinkElement } from '../elements/link/link.element';
import { Theme } from '@emotion/react';
import { SxProps } from '@mui/system';
import { PAGE } from '../../router/route.constant';
import { ImageSizeType } from '../elements/image/image.enum';

export interface LogoComponentProps {
  url: string;
  height?: number;
  sx?: SxProps<Theme>;
}

export const LogoComponent: React.FC<LogoComponentProps> = ({ url, height = STYLE.HEIGHT_LOGO_DEFAULT, sx = {} }) => {
  const navigate = useNavigate();

  const toHome = () => navigate(PAGE.DASHBOARD.path);

  return (
    <LinkElement href={PAGE.DASHBOARD.path} sx={{ height, ...sx }}>
      <ImageElement url={url} onClick={toHome} sizeType={ImageSizeType.FULL_WIDTH} sx={{ height }} />
    </LinkElement>
  );
};
