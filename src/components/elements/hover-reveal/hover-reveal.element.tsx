import React, { ReactNode } from 'react';
import { StackRowAlignJustCenter } from '../../styles/stack.style';

export interface HoverRevealElementProps {
  front: ReactNode; // phần hiển thị bình thường
  back: ReactNode; // phần hiển thị khi hover
  disabled?: boolean;
}

export const HoverRevealElement: React.FC<HoverRevealElementProps> = ({ front, back, disabled = false }) => {
  return (
    <StackRowAlignJustCenter
      sx={{
        position: 'relative',
        flex: 1,
        backgroundColor: 'blue',
        cursor: disabled ? 'default' : 'pointer',
        '& > .hover': { transition: 'opacity 0.3s ease', position: 'absolute' },
        ...(disabled
          ? {
              // Nếu disable hover, luôn hiển thị front, ẩn back
              '& .hover-front': { opacity: 1 },
              '& .hover-back': { opacity: 0 },
            }
          : {
              // Nếu không disable hover, dùng hiệu ứng
              '&:hover .hover-front': { opacity: 0 },
              '&:hover .hover-back': { opacity: 1 },
            }),
      }}
    >
      <StackRowAlignJustCenter className="hover hover-front" sx={{ opacity: 1 }}>
        {front}
      </StackRowAlignJustCenter>

      <StackRowAlignJustCenter className="hover hover-back" sx={{ opacity: 0 }}>
        {back}
      </StackRowAlignJustCenter>
    </StackRowAlignJustCenter>
  );
};
