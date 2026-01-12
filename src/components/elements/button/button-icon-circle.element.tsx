import { ButtonProps, IconButton, useTheme } from "@mui/material";
import React from "react";
import { IconElement } from "../icon/icon.element";
import { OPACITY } from "../../../common/constant/opacity.constant";
import { LoadingComponent } from "../../loading/loading.component";

export interface ButtonIconCircleElementProps extends ButtonProps {
  icon: string;
}

export const ButtonIconCircleElement: React.FC<
  ButtonIconCircleElementProps
> = ({
  loading = false,
  disabled = false,
  icon,
  color,
  size = "medium",
  sx,
  ...rest
}) => {
  const { palette } = useTheme();

  if (!color) sx = { color: palette.text.primary, ...sx };

  return (
    <IconButton
      {...rest}
      sx={{
        ...sx,
        backgroundColor: palette.divider + OPACITY[10],
        "&:hover": {
          backgroundColor: palette.divider + OPACITY[25],
          color: palette.primary.main,
        },
      }}
      size={size}
      disabled={disabled || (loading as boolean)}
    >
      {loading ? (
        <LoadingComponent
          color={palette.primary.contrastText}
          size="small"
          sx={{ minHeight: 24.5 }}
        />
      ) : (
        <IconElement icon={icon} sx={{ cursor: "pointer" }} size={size} />
      )}
    </IconButton>
  );
};
