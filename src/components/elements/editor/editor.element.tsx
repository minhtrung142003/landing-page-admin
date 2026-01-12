/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  FormControl,
  FormHelperText,
  InputLabel,
  Stack,
  SxProps,
  Theme,
  useTheme,
} from "@mui/material";
import React from "react";
import { STYLE } from "../../../common/constant";
import Editor from "ckeditor5-custom-build/build/ckeditor";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { ckeditor } from "../../../common/config";
import { IconElement } from "../icon/icon.element";
import { StackLabel } from "../../styles/stack.style";
import { SnackbarType, useSnackbar } from "../../../hooks/use-snackbar.hook";
import { checkUploadFile } from "../../../common/utils/other/check-upload-file.utils";
import { ChangeEventCustom } from "../../../common/interfaces/change-event-custom.interface";
import { getErrorMessage } from "../../../common/utils/string.utils";

export interface EditorElementProps {
  name?: string;
  label: string;
  iconLabel?: string;
  required?: boolean;
  minHeight?: number;
  error?: string;
  placeholder?: string;
  value?: any;
  isResetData?: boolean;
  helperText?: string;
  onChange?: (event: ChangeEventCustom<any>) => void;
  sx?: SxProps<Theme>;
  toolbar?: any;
}

export const EditorElement: React.FC<EditorElementProps> = ({
  name,
  label,
  iconLabel = "blur_on",
  required = false,
  minHeight = 260,
  error = "",
  placeholder = "Enter...",
  value,
  isResetData,
  helperText,
  onChange,
  toolbar = ckeditor.toolbarFull,
}) => {
  const { palette } = useTheme();

  const { showSnackbar } = useSnackbar();

  const change = (data: any) => onChange?.({ target: { name, value: data } });

  const uploadAdapter = (loader: any) => {
    return {
      upload: async () => {
        try {
          const file = await loader.file;

          const url = await checkUploadFile(file);

          return { default: url };
        } catch (error) {
          showSnackbar({
            message: getErrorMessage(error),
            type: SnackbarType.ERROR,
          });
          return { default: "" }; // Fix tạm bug chờ tìm hiểu sau
        }
      },
    };
  };

  React.useEffect(() => {
    const domEditableElement: any = document.querySelector(
      ".ck-editor__editable"
    );

    // Get the editor instance from the editable element.
    if (domEditableElement) {
      const editorInstance = domEditableElement.ckeditorInstance;

      // Use the editor instance API.
      editorInstance.setData("");
    }
  }, [isResetData]);

  return (
    <FormControl error={Boolean(error)} variant="outlined">
      <InputLabel
        shrink
        required={required}
        sx={{
          display: "flex",
          backgroundColor: palette.background.paper,
          paddingLeft: "8px",
          paddingRight: `9px`,
          transform: `translate(10px, -9px) scale(0.75)`,
        }}
      >
        <StackLabel>
          <IconElement
            icon={iconLabel}
            sx={{ fontSize: STYLE.TEXT_FIELD.FONT_SIZE_LABEL }}
          />
          {label}
        </StackLabel>
      </InputLabel>
      <Stack
        sx={{
          flex: 1,
          "--ck-font-size-base": "12.5px",
          "--ck-color-base-foreground": "red",
          "--ck-color-base-background": palette.background.default,
          "--ck-color-base-border": palette.divider,
          "--ck-color-base-action": "red",
          "--ck-color-base-focus": "red",
          "--ck-color-base-text": palette.text.primary,
          "--ck-color-base-active": "red",
          "--ck-color-base-active-focus": "red",
          "--ck-color-base-error": palette.error.main,
          "--ck-color-focus-border-coordinates": "0, 0%, 50%",
          "--ck-color-focus-border":
            "hsl(var(--ck-color-focus-border-coordinates))",
          "--ck-color-focus-outer-shadow": "transparent",
          "--ck-color-focus-disabled-shadow": "red",
          "--ck-color-focus-error-shadow": "red",
          "--ck-color-text": "var(--ck-color-base-text)",
          "--ck-color-shadow-drop": "red",
          "--ck-color-shadow-drop-active": "red",
          "--ck-color-shadow-inner": "rgba(0, 0, 0, .1)",
          "--ck-color-button-default-background": "transparent",
          "--ck-color-button-default-hover-background": palette.action.hover,
          "--ck-color-button-default-active-background": palette.primary.dark,
          "--ck-color-button-default-disabled-background": "transparent",
          "--ck-color-button-on-background": palette.primary.main,
          "--ck-color-button-on-hover-background": palette.primary.main,
          "--ck-color-button-on-active-background": "red",
          "--ck-color-button-on-disabled-background": "red",
          "--ck-color-button-on-color": palette.text.primary,
          "--ck-color-button-action-background": "var(--ck-color-base-action)",
          "--ck-color-button-action-hover-background": "#4d9d30",
          "--ck-color-button-action-active-background": "#4d9d30",
          "--ck-color-button-action-disabled-background": "#7ec365",
          "--ck-color-button-action-text": "var(--ck-color-base-background)",
          "--ck-color-button-save": "#008a00",
          "--ck-color-button-cancel": palette.text.primary,
          "--ck-color-switch-button-off-background": "red",
          "--ck-color-switch-button-off-hover-background": "red",
          "--ck-color-switch-button-on-background":
            "var(--ck-color-button-action-background)",
          "--ck-color-switch-button-on-hover-background": "#4d9d30",
          "--ck-color-switch-button-inner-background":
            "var(--ck-color-base-background)",
          "--ck-color-switch-button-inner-shadow": "red",
          "--ck-color-dropdown-panel-background":
            "var(--ck-color-base-background)",
          "--ck-color-dropdown-panel-border": "var(--ck-color-base-border)",
          "--ck-color-input-background": "var(--ck-color-base-background)",
          "--ck-color-input-border": "var(--ck-color-base-border)",
          "--ck-color-input-error-border": "var(--ck-color-base-error)",
          "--ck-color-input-text": "var(--ck-color-base-text)",
          "--ck-color-input-disabled-background": "red",
          "--ck-color-input-disabled-border": "var(--ck-color-base-border)",
          "--ck-color-input-disabled-text": "red",
          "--ck-color-list-background": "var(--ck-color-base-background)",
          "--ck-color-list-button-hover-background":
            "var(--ck-color-button-default-hover-background)",
          "--ck-color-list-button-on-background": palette.action.hover,
          "--ck-color-list-button-on-background-focus": palette.action.hover,
          "--ck-color-list-button-on-text": palette.text.primary,
          "--ck-color-panel-background": "var(--ck-color-base-background)",
          "--ck-color-panel-border": "var(--ck-color-base-border)",
          "--ck-color-toolbar-background": "var(--ck-color-base-background)",
          "--ck-color-toolbar-border": "var(--ck-color-base-border)",
          "--ck-color-tooltip-background": "var(--ck-color-base-text)",
          "--ck-color-tooltip-text": "var(--ck-color-base-background)",
          "--ck-color-engine-placeholder-text": palette.text.primary,
          "--ck-color-upload-bar-background": "red",
          "--ck-color-link-default": "red",
          "--ck-color-link-selected-background": "red",
          "--ck-color-link-fake-selection": "red",
          "--ck-color-highlight-background": "red",
          "--ck-disabled-opacity": ".5",
          "--ck-focus-outer-shadow-geometry": "0 0 0 3px",
          "--ck-focus-outer-shadow":
            "var(--ck-focus-outer-shadow-geometry) var(--ck-color-focus-outer-shadow)",
          "--ck-focus-disabled-outer-shadow":
            "var(--ck-focus-outer-shadow-geometry) var(--ck-color-focus-disabled-shadow)",
          "--ck-focus-error-outer-shadow":
            "var(--ck-focus-outer-shadow-geometry) var(--ck-color-focus-error-shadow)",
          "--ck-focus-ring": "1px solid var(--ck-color-focus-border)",
          "--ck-line-height-base": "1.84615",
          "--ck-font-face": "Helvetica, Arial, Tahoma, Verdana, Sans-Serif",
          "--ck-font-size-tiny": "0.7em",
          "--ck-font-size-small": "0.75em",
          "--ck-font-size-normal": "1em",
          "--ck-font-size-big": "1.4em",
          "--ck-font-size-large": "1.8em",
          "--ck-ui-component-min-height": "2.3em",

          "& .ck.ck-toolbar": {
            borderTopRightRadius: `${STYLE.BORDER_RADIUS_ELEMENT} !important`,
            borderTopLeftRadius: `${STYLE.BORDER_RADIUS_ELEMENT} !important`,
          },
          "& .ck.ck-content": {
            borderBottomRightRadius: `${STYLE.BORDER_RADIUS_ELEMENT} !important`,
            borderBottomLeftRadius: `${STYLE.BORDER_RADIUS_ELEMENT} !important`,
          },
        }}
      >
        <CKEditor
          editor={Editor}
          data={value}
          onReady={(editor: any) => {
            editor.editing.view.change((writer: any) => {
              writer.setStyle(
                "min-height",
                minHeight + "px",
                editor.editing.view.document.getRoot()
              );
              writer.setStyle(
                "padding",
                `5px ${STYLE.PADDING_GAP_LAYOUT}`,
                editor.editing.view.document.getRoot()
              );
            });

            editor.plugins.get("FileRepository").createUploadAdapter =
              function (loader: any) {
                return uploadAdapter(loader);
              };
          }}
          onChange={(event: any, editor: any) => {
            change(editor.getData());
          }}
          config={{
            placeholder,
            toolbar,
          }}
        />
      </Stack>
      {(error || helperText) && (
        <FormHelperText error={Boolean(error)}>
          {error || helperText}
        </FormHelperText>
      )}
    </FormControl>
  );
};
