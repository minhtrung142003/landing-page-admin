import {
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormGroup,
  Switch,
} from "@mui/material";
import React, { useState } from "react";
import { DialogElement } from "./dialog.element";

interface ExportOptionsDialogElementProps {
  open: boolean;
  onClose: () => void;
  onExportExcel: (selectAll: boolean) => void;
  onExportPDF: (selectAll: boolean) => void;
  title?: string;
  selectAll?: boolean;
  showSelectAll?: boolean;
}

export const ExportOptionsDialogElement: React.FC<
  ExportOptionsDialogElementProps
> = ({
  open,
  onClose,
  onExportExcel,
  onExportPDF,
  title = "Chọn định dạng xuất",
  selectAll = false,
  showSelectAll = false,
}) => {
  const [selectedFormat, setSelectedFormat] = useState<"excel" | "pdf">(
    "excel"
  );
  const [isSelectAll, setIsSelectAll] = useState(selectAll);

  const handleExport = () => {
    if (selectedFormat === "excel") {
      onExportExcel(isSelectAll);
    } else {
      onExportPDF(isSelectAll);
    }
    setIsSelectAll(false);
    onClose();
  };

  const handleClose = () => {
    setIsSelectAll(false);
    onClose();
  };

  return (
    <DialogElement
      open={open}
      onClose={handleClose}
      sx={{ width: 350 }}
      label={title}
      showCloseIcon={true}
      nodeContent={
        <Box sx={{ py: 2 }}>
          <RadioGroup
            value={selectedFormat}
            onChange={(e) =>
              setSelectedFormat(e.target.value as "excel" | "pdf")
            }
            sx={{ gap: 1 }}
          >
            <FormControlLabel
              value="pdf"
              control={<Radio />}
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    component="img"
                    src="/images/pdf.svg"
                    alt="PDF"
                    sx={{ width: 24, height: 24 }}
                  />
                  <Typography>{isSelectAll ? "PDF All" : "PDF"}</Typography>
                </Box>
              }
            />
            <FormControlLabel
              value="excel"
              control={<Radio />}
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    component="img"
                    src="/images/excel.svg"
                    alt="Excel"
                    sx={{ width: 24, height: 24 }}
                  />
                  <Typography>{isSelectAll ? "Excel All" : "Excel"}</Typography>
                </Box>
              }
            />
          </RadioGroup>

          {showSelectAll && (
            <FormGroup sx={{ mt: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={isSelectAll}
                    onChange={(e) => setIsSelectAll(e.target.checked)}
                  />
                }
                label="Xuất tất cả"
              />
            </FormGroup>
          )}
        </Box>
      }
      buttonLeft={{
        content: "Huỷ",
        onClick: handleClose,
        variant: "outlined",
      }}
      buttonRight={{
        content: "Xuất",
        onClick: () => {
          handleExport();
          setIsSelectAll(false);
        },
        variant: "contained",
      }}
    />
  );
};
