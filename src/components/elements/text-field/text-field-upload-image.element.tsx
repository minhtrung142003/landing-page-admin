import {
  BaseTextFieldProps,
  Box,
  Fade,
  FormControl,
  FormHelperText,
  Stack,
  SxProps,
  Theme,
  useTheme,
} from "@mui/material";
import React from "react";
import { STYLE } from "../../../common/constant";
import { FileWithPreviewOrUrl } from "../../../common/interfaces/image-width-preview-or-url.interface";
import { FileWithPreview } from "../../../common/interfaces/image-with-preview.interface";
import { ImageEmpty } from "../../styles/image.style";
import { InputLabelCustom } from "../../styles/input.style";
import { StackLabel } from "../../styles/stack.style";
import { ButtonUploadFileElement } from "../button/button-upload-file.element";
import { IconElement } from "../icon/icon.element";
import { ChangeEventCustom } from "../../../common/interfaces/change-event-custom.interface";

export interface TextFieldUploadImageElementProps
  extends Omit<BaseTextFieldProps, "error"> {
  iconLabel?: string;
  direction?: "row" | "column";
  error?: string | boolean;
  value?: FileWithPreviewOrUrl;
  isBorderRadiusImage?: boolean;
  onChange?: (event: ChangeEventCustom<FileWithPreview>) => void;
  sxImage?: SxProps<Theme>;
}

export const TextFieldUploadImageElement: React.FC<
  TextFieldUploadImageElementProps
> = ({
  name,
  label,
  iconLabel = "home_storage",
  required = false,
  direction = "row",
  error = "",
  value,
  helperText,
  isBorderRadiusImage,
  onChange,
  sxImage,
  sx,
}) => {
  const { palette } = useTheme();

  const change = (files: FileWithPreview[]) =>
    onChange?.({ target: { name, value: files[0] } });

  return (
    <FormControl error={Boolean(error)} variant="outlined" sx={{ ...sx }}>
      <InputLabelCustom shrink required={required}>
        <StackLabel>
          <IconElement
            icon={iconLabel}
            sx={{ fontSize: STYLE.TEXT_FIELD.FONT_SIZE_LABEL }}
          />
          {label}
        </StackLabel>
      </InputLabelCustom>

      <Stack
        direction={direction}
        className="scroll-x"
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          gap: "14px",
          padding: "14px",
          border: `1px solid ${error ? palette.error.main : palette.divider}`,
          borderRadius: STYLE.BORDER_RADIUS_ELEMENT,
          "&:hover": {
            borderColor: error ? palette.error.main : palette.text.primary,
          },
          "&:focus-within": {
            borderColor: palette.primary.main,
            boxShadow: `0 0 0 2px ${palette.primary.light}`,
          },
          overflow: "auto",
          height: "100%",
        }}
      >
        {value ? (
          <Fade in={true} timeout={300}>
            <Stack>
              <Box
                component="img"
                src={
                  value
                    ? typeof value === "string"
                      ? value
                      : value.preview
                    : ""
                }
                sx={{
                  width: "auto",
                  minWidth: 50,
                  height: 50,
                  borderRadius: isBorderRadiusImage
                    ? STYLE.BORDER_RADIUS_ELEMENT
                    : "none",
                  objectFit: "contain",
                  ...sxImage,
                }}
              />
            </Stack>
          </Fade>
        ) : (
          <ImageEmpty sx={{ ...sxImage }} />
        )}
        <ButtonUploadFileElement onChange={change} />
      </Stack>

      {(error || helperText) && (
        <FormHelperText error={Boolean(error)}>
          {error || helperText}
        </FormHelperText>
      )}
    </FormControl>
  );
};
