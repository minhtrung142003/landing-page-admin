import React, { useEffect, useState } from 'react';
import { TextField, Box, BaseTextFieldProps } from '@mui/material';
import { ChangeEventCustom } from '../../../common/interfaces/change-event-custom.interface';
import { StackLabel } from '../../styles/stack.style';
import { IconElement } from '../icon/icon.element';
import { STYLE } from '../../../common/constant';

export interface TextFieldColorPickerElementProps extends BaseTextFieldProps {
  iconLabel?: string;
  error?: any;
  onChange?: (event: ChangeEventCustom<string>) => void;
}

export const TextFieldColorPickerElement: React.FC<TextFieldColorPickerElementProps> = ({
  name,
  label,
  iconLabel = 'edit_note',
  error = '',
  placeholder = 'Nhập dữ liệu...',
  value,
  helperText,
  onChange,
  sx = {},
  ...rest
}) => {
  const [color, setColor] = useState('');

  useEffect(() => {
    setColor(value as string);
  }, [value]);

  const change = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.({ target: { name, value: event.target.value || undefined } });
    setColor(event.target.value);
  };

  return (
    <Box>
      <TextField
        InputLabelProps={{ shrink: true, sx: { display: 'flex' } }}
        label={
          <StackLabel>
            {iconLabel && <IconElement icon={iconLabel} sx={{ fontSize: STYLE.TEXT_FIELD.FONT_SIZE_LABEL }} />}
            {label}
          </StackLabel>
        }
        error={Boolean(error)}
        helperText={error || helperText}
        placeholder={placeholder}
        value={color || ''}
        onChange={change}
        name={name}
        sx={{ ...sx }}
        InputProps={{
          endAdornment: (
            <Box sx={{ position: 'relative', width: 24, height: 24 }}>
              {/* Box hiển thị màu */}
              <Box
                sx={{
                  width: '100%',
                  height: '100%',
                  bgcolor: color,
                  borderRadius: 1,
                  border: '1px solid #ccc',
                }}
              />

              {/* Input color đè lên, trong suốt nhưng vẫn click được */}
              <input
                type="color"
                value={color}
                onChange={change}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0, // ẩn hoàn toàn
                  cursor: 'pointer',
                  border: 'none',
                  padding: 0,
                }}
              />
            </Box>
          ),
        }}
        {...rest}
      />
    </Box>
  );
};
