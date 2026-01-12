import { Stack, SxProps, Theme } from '@mui/material';
import React from 'react';
import DOMPurify from 'dompurify';
import '../../../assets/css/Ckeditor.css';

export interface EditorContentElementProps {
  content: string;
  sx?: SxProps<Theme>;
}

export const EditorContentElement: React.FC<EditorContentElementProps> = ({ content, sx = {} }) => {
  return (
    <Stack
      className="ck-content"
      sx={{
        ...sx,
        '& > div': {
          '& > :first-of-type': {
            marginTop: 0,
          },
          '& > :last-child': {
            marginBottom: 0,
          },
        },
      }}
    >
      <div
        dangerouslySetInnerHTML={{
          __html: DOMPurify.sanitize(content),
        }}
      />
    </Stack>
  );
};
