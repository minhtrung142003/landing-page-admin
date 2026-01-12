import {
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogProps,
  DialogTitle,
  Stack,
  useTheme,
  IconButton,
} from '@mui/material';
import React, { ReactNode, useState } from 'react';
import { STYLE } from '../../../common/constant';
import { ButtonElement, ButtonElementProps } from '../button/button.element';
import { IconContentElement } from '../icon/icon-content.element';
import { IconElement } from '../icon/icon.element';
import { Form } from 'formik';
import { StackRowAlignCenterJustBetween, StackRow } from '../../styles/stack.style';
import { useSelector } from 'react-redux';
import { Mode } from '../../../common/enums/mode.enum';
import { LoadingComponent } from '../../loading/loading.component';

export interface DialogElementProps extends DialogProps {
  iconLabel?: string;
  label: string;
  nodeLabel?: ReactNode;
  nodeHelp?: ReactNode;
  nodeBottomLeft?: ReactNode;
  buttonRight?: ButtonElementProps;
  buttonCenter?: ButtonElementProps;
  buttonLeft?: ButtonElementProps;
  // direction?: 'column' | 'row';
  nodeContent?: ReactNode;
  isForm?: boolean;
  widthButton?: number;
  loading?: boolean;
  isContentTextField?: boolean; //  Khi content là texfield sẽ bị che label. Khi này cần padding top 1 để nó không bị che
  fixedHeaderFooter?: boolean;
  showCloseIcon?: boolean;
}

export const DialogWrapper: React.FC<{ isForm: boolean; children: ReactNode }> = ({ isForm = false, children }) => {
  return isForm ? <Form noValidate>{children}</Form> : <React.Fragment>{children}</React.Fragment>;
};

export const DialogElement: React.FC<DialogElementProps> = ({
  iconLabel = 'leaderboard',
  label,
  nodeLabel,
  nodeHelp,
  nodeBottomLeft,
  buttonRight,
  buttonCenter,
  buttonLeft,
  // direction = 'column',
  nodeContent,
  sx,
  isForm = false,
  widthButton,
  loading,
  isContentTextField = false,
  fixedHeaderFooter = false,
  showCloseIcon = false,
  ...rest
}) => {
  const { palette } = useTheme();

  const mode = useSelector((state: any) => state.system.mode);

  const [openHelp, setOpenHelp] = useState(false);

  // STYLE
  if (widthButton)
    [buttonLeft, buttonCenter, buttonRight].forEach((btn) => btn && (btn.sx = { width: widthButton, ...btn.sx }));

  return (
    <Dialog
      disableScrollLock
      {...rest}
      PaperProps={{
        sx: { borderRadius: STYLE.BORDER_RADIUS_ELEMENT_WRAPPER, maxWidth: 1200, maxHeight: '80%', ...sx },
      }}
      BackdropProps={{
        sx: {
          backgroundColor: mode === Mode.DARK ? 'rgba(0, 0, 0, 0.8)' : 'rgba(0, 0, 0, 0.6)',
        },
      }}
    >
      <DialogTitle
        className="header-dialog"
        component={'div'}
        sx={{
          display: 'flex',
          padding: `calc(${STYLE.PADDING_GAP_LAYOUT} * 1.5)`,
          paddingBottom: STYLE.PADDING_GAP_LAYOUT,
          gap: STYLE.PADDING_GAP_ITEM_SMALL,
          backgroundColor: palette.background.paper,
          alignItems: 'center',
          justifyContent: 'space-between',
          ...(fixedHeaderFooter ? { position: 'sticky', top: 0, zIndex: 2 } : {}),
        }}
      >
        <StackRow sx={{ flex: 1 }}>
          {label && <IconContentElement icon={iconLabel} content={label} size="medium" />}
          {nodeLabel}
        </StackRow>
        {showCloseIcon && (
          <IconButton
            onClick={(e) => rest.onClose?.(e, 'backdropClick')}
            sx={{
              color: palette.text.secondary,
              '&:hover': {
                color: palette.text.primary,
                backgroundColor: palette.action.hover,
              },
            }}
          >
            <IconElement icon="close" />
          </IconButton>
        )}
      </DialogTitle>
      <DialogWrapper isForm={isForm}>
        {loading ? (
          <LoadingComponent />
        ) : (
          <DialogContent
            className="content-dialog"
            sx={{
              padding: 0,
              paddingBottom: !buttonLeft && !buttonRight ? `calc(${STYLE.PADDING_GAP_LAYOUT} * 1.5)` : 0,
              px: `calc(${STYLE.PADDING_GAP_LAYOUT} * 1.5)`,
              backgroundColor: palette.background.paper,
              ...(isContentTextField ? { paddingTop: 1 } : {}),
              ...(fixedHeaderFooter ? { overflowY: 'auto' } : {}),
            }}
          >
            {nodeContent}
          </DialogContent>
        )}

        {(buttonLeft || buttonRight) && (
          <DialogActions
            className="footer-dialog"
            sx={{
              padding: `calc(${STYLE.PADDING_GAP_LAYOUT} * 1.5)`,
              paddingTop: STYLE.PADDING_GAP_LAYOUT,
              backgroundColor: palette.background.paper,
              ...(fixedHeaderFooter ? { position: 'sticky', bottom: 0, zIndex: 2 } : {}),
            }}
          >
            <Stack sx={{ flex: 1 }}>
              <StackRowAlignCenterJustBetween>
                <StackRow>
                  {nodeBottomLeft}
                  {nodeHelp && (
                    <ButtonElement
                      variant="outlined"
                      content="Giúp đỡ"
                      endIcon={openHelp ? 'keyboard_arrow_down' : 'keyboard_arrow_up'}
                      size="medium"
                      onClick={() => setOpenHelp(!openHelp)}
                      fullWidth={false}
                    />
                  )}
                </StackRow>

                <StackRow sx={{ flex: 1, justifyContent: 'flex-end' }}>
                  {buttonLeft && <ButtonElement {...buttonLeft} fullWidth={false} />}
                  {buttonCenter && <ButtonElement {...buttonCenter} fullWidth={false} />}
                  {buttonRight && <ButtonElement {...buttonRight} fullWidth={false} />}
                </StackRow>
              </StackRowAlignCenterJustBetween>
            </Stack>
          </DialogActions>
        )}
      </DialogWrapper>

      <Collapse in={openHelp} timeout={500}>
        {
          <Stack
            sx={{
              maxHeight: 200,
              padding: `calc(${STYLE.PADDING_GAP_LAYOUT} * 1.5)`,
              paddingTop: 0,
              overflowY: 'auto',
              backgroundColor: palette.background.paper,
            }}
          >
            {nodeHelp}
          </Stack>
        }
      </Collapse>
    </Dialog>
  );
};
