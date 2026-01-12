import { Stack, SxProps, Theme, Typography } from "@mui/material";
import React from "react";
import { TypographyOneLine } from "./typography-limit-one-line.component";
import { getLimitLineCss } from "../../../common/utils/other.utils";

export interface TypographyContentCaptionProps {
  sx?: SxProps<Theme>;
  content: string;
  caption: string;
}

export const TypographyContentCaption: React.FC<
  TypographyContentCaptionProps
> = ({ content, caption, sx = {} }) => {
  return (
    <Stack gap={0} sx={{ ...sx }}>
      <TypographyOneLine content={content} />
      <Typography
        variant="caption"
        sx={{
          ...getLimitLineCss(1),
          color: "text.disabled",
          lineHeight: 1.4,
          transform: "translateY(2px)",
        }}
      >
        {caption}
      </Typography>
    </Stack>
  );
};
