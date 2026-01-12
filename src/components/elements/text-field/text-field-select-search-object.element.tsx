/* eslint-disable @typescript-eslint/no-explicit-any */
import { Chip, SxProps } from '@mui/material';
import Autocomplete, { AutocompleteRenderOptionState } from '@mui/material/Autocomplete';
import TextField, { BaseTextFieldProps } from '@mui/material/TextField';
import React, { useRef } from 'react';
import { STYLE } from '../../../common/constant';
import { EmptyComponent } from '../../empty/empty.component';
import { LoadingComponent } from '../../loading/loading.component';
import { PaperSelect } from '../../styles/paper.style';
import { StackLabel } from '../../styles/stack.style';
import { IconElement } from '../icon/icon.element';

export interface TextFieldSelectSearchObjectElementProps extends BaseTextFieldProps {
  openTest?: boolean;
  iconLabel?: string;
  error?: any;
  multiple?: boolean;
  loading?: boolean;
  isLoadingMore?: boolean;
  options?: any[];
  onChange?: (event: React.ChangeEvent<HTMLInputElement> | any) => void;
  onInputChange?: (event: React.SyntheticEvent, newInputValue: string, reason: string) => void;
  onListScroll?: (event: React.SyntheticEvent) => void;
  renderOption?: (
    props: React.HTMLAttributes<HTMLLIElement>,
    option: any,
    state: AutocompleteRenderOptionState,
  ) => React.ReactNode;
  isOptionEqualToValue?: (option: any, value: any) => boolean;
  getOptionLabel?: (option: any) => any;
  freeSolo?: boolean;
  sxOptions?: SxProps;
  limitTags?: number;
}

export const TextFieldSelectSearchObjectElement: React.FC<TextFieldSelectSearchObjectElementProps> = ({
  name,
  openTest = false,
  label,
  iconLabel = 'checklist',
  error = '',
  placeholder = 'Tìm kiếm...',
  value,
  multiple = false,
  loading,
  isLoadingMore = false,
  disabled = false,
  fullWidth = true,
  helperText,
  options,
  onInputChange,
  onListScroll,
  renderOption,
  onChange,
  isOptionEqualToValue,
  getOptionLabel,
  sx = {},
  freeSolo = false,
  sxOptions = {},
  limitTags = undefined,
  ...restInput
}) => {
  const scrollPositionRef = useRef<number>(0);
  const listboxRef = useRef<HTMLUListElement | null>(null);
  const isScrollingRef = useRef<boolean>(false);

  const change = (_: any, value: any) => {
    onChange?.({ target: { name, value } });
  };

  return (
    <Autocomplete
      openOnFocus
      // open
      options={options || []}
      onOpen={() => {
        // Restore scroll when dropdown opens
        requestAnimationFrame(() => {
          if (listboxRef.current && scrollPositionRef.current > 0) {
            listboxRef.current.scrollTop = scrollPositionRef.current;
          }
        });
      }}
      sx={{
        '& .MuiChip-root': {
          borderRadius: STYLE.BORDER_RADIUS_ELEMENT,
          padding: '0 4px',
          margin: '0px 1px',
          height: '24px',
          '& .MuiChip-deleteIcon': { fontSize: '18px', marginRight: '0px' },
          '& .MuiChip-label': { paddingLeft: '1px', transform: 'translateY(0.5px)', paddingRight: 1.5 },
          '&.Mui-disabled': { opacity: 1 },
        },
        ...sx,
      }}
      limitTags={limitTags}
      {...(openTest && { open: openTest })}
      renderTags={(value, getTagProps) =>
        value.map((option, index) => (
          <Chip
            {...getTagProps({ index })}
            key={index}
            label={getOptionLabel ? getOptionLabel(option) : option?.label || option}
            size="small"
            disabled={disabled}
          />
        ))
      }
      getOptionLabel={getOptionLabel}
      value={value || (multiple ? [] : null)}
      disabled={disabled}
      freeSolo={freeSolo}
      onChange={change}
      onInputChange={(event, newInputValue, reason) => {
        if (reason === 'input') onInputChange?.(event, newInputValue, reason);
      }}
      renderOption={renderOption ? renderOption : (props, option) => <li {...props}>{getOptionLabel!(option)}</li>}
      multiple={multiple}
      disableCloseOnSelect={multiple}
      disableListWrap
      fullWidth={fullWidth}
      loading={loading}
      clearIcon={<IconElement icon="close_small" />}
      popupIcon={<IconElement icon="arrow_drop_down" />}
      isOptionEqualToValue={isOptionEqualToValue}
      noOptionsText={<EmptyComponent />}
      loadingText={<LoadingComponent />}
      ListboxProps={{
        ref: (instance) => {
          listboxRef.current = instance as HTMLUListElement;
          // Restore scroll position after options render
          if (instance && scrollPositionRef.current > 0 && isScrollingRef.current && !isLoadingMore) {
            // Use multiple RAFs to ensure DOM is fully updated
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                if (listboxRef.current) {
                  listboxRef.current.scrollTop = scrollPositionRef.current;
                  isScrollingRef.current = false;
                }
              });
            });
          }
        },
        onScroll: (event) => {
          // Prevent scroll trigger when loading
          if (isLoadingMore) {
            event.preventDefault();
            return;
          }

          const listboxNode = event.currentTarget;
          // Save scroll position
          scrollPositionRef.current = listboxNode.scrollTop;
          isScrollingRef.current = true;

          // Check if scrolled to bottom (with small buffer to prevent premature trigger)
          const isNearBottom = listboxNode.scrollTop + listboxNode.clientHeight >= listboxNode.scrollHeight - 10;
          if (isNearBottom && !isLoadingMore) {
            onListScroll?.(event);
          }
        },
        style: {
          pointerEvents: isLoadingMore ? 'none' : 'auto',
        },
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          InputLabelProps={{ shrink: true, sx: { display: 'flex' } }}
          label={
            <StackLabel>
              {iconLabel && <IconElement icon={iconLabel} sx={{ fontSize: STYLE.TEXT_FIELD.FONT_SIZE_LABEL }} />}

              {label}
            </StackLabel>
          }
          error={Boolean(error)}
          name={name}
          placeholder={placeholder}
          helperText={error || helperText}
          {...restInput}
        />
      )}
      PaperComponent={({ children }) => <PaperSelect sx={sxOptions}>{children}</PaperSelect>}
    />
  );
};
