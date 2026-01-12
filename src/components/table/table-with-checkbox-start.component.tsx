import { Fade, SxProps, Table, TableBody, TableCell, TableRow, Theme, useTheme } from '@mui/material';
import React from 'react';
import { EmptyComponent } from '../empty/empty.component';
import { LoadingComponent } from '../loading/loading.component';
import { StackRowAlignJustCenter } from '../styles/stack.style';
import { TableContainerPart } from './part/table-container.part';
import { TableHeadPart } from './part/table-head.part';
import { DISABLED_DEFAULT, getStyleCell, getStyleRow } from './table.constant';
import { Column, OnClickRow, OnDisabled } from './table.interface';
import { CheckboxElement } from '../elements/check-box/check-box.element';
import { ButtonIconElement } from '../elements/button/button-icon.element';

export interface TableWithCheckboxStartComponentProps<R> {
  loading?: boolean;
  columns: Column<R>[];
  rows?: R[];
  indexLoadingRow?: number;
  isStickyActions?: boolean;
  sx?: SxProps<Theme>;
  sxHead?: SxProps<Theme>;
  sxBody?: SxProps<Theme>;
  sxRow?: { [key: number]: SxProps<Theme> };
  rowSpanProperty?: string;
  idsSelectedObj?: Record<string, R>;

  onClickRow?: OnClickRow<R>;
  onDisabled?: OnDisabled<R>;

  onSelectAllRow?: (checkedAll: boolean) => void;

  // end row
  onSelectRow?: OnClickRow<R>;
  onDeleteRow?: OnClickRow<R>;
  onInfoRow?: OnClickRow<R>;
  onHistoryRow?: OnClickRow<R>;
  onCopyRow?: OnClickRow<R>;
  onUpdateRow?: OnClickRow<R>;
}

type TableWithCheckboxStartComponentType = <R>(props: TableWithCheckboxStartComponentProps<R>) => React.JSX.Element;

export const TableWithCheckboxStartComponent: TableWithCheckboxStartComponentType = ({
  loading = false,
  rows = [],
  columns: initialColumns,
  indexLoadingRow,
  isStickyActions = false,
  sx = {},
  sxHead = {},
  sxBody = {},
  sxRow = {},
  rowSpanProperty,
  idsSelectedObj = {},

  onClickRow,
  onDisabled,

  onSelectAllRow,

  // end row
  onSelectRow,
  onDeleteRow,
  onInfoRow,
  onHistoryRow,
  onCopyRow,
  onUpdateRow,
}) => {
  if (rows.length && onSelectRow && !(rows[0] as any)?.id)
    throw new Error('Vui lòng sử dụng rows có id để dùng chức năng onSelectRow!');
  if (onSelectAllRow && !onSelectRow) throw new Error('Vui lòng thêm onSelectRow để dùng chức năng onSelectAllRow!');

  const { palette } = useTheme();

  const lengthActions = [onSelectRow, onDeleteRow, onInfoRow, onHistoryRow, onCopyRow, onUpdateRow].filter(
    Boolean,
  ).length;
  const widthActions = lengthActions * 37.13 + (lengthActions - 1) * 16 + 16;

  const columns = React.useMemo(() => {
    const updateColumns = [...initialColumns];

    // Add checkbox column at the beginning if onSelectRow is provided
    if (onSelectRow) {
      updateColumns.unshift({
        id: 'checkbox-select',
        label: '',
        width: 65,
        alignHead: 'center',
        render: (row, index) => {
          const disabled = onDisabled ? onDisabled(row, index) : { ...DISABLED_DEFAULT };
          const disabledByParent = disabled.DISABLED_ROW || disabled.DISABLED_ALL_ACTIONS;

          return (
            <CheckboxElement
              isSameButton
              checked={Boolean(idsSelectedObj[(row as any).id])}
              onClick={() => onSelectRow(row, index)}
              disabled={disabledByParent || disabled.SELECT}
              sx={{
                backgroundColor: 'transparent',
              }}
            />
          );
        },
      });
    }

    // Add actions column at the end if any action is provided (without checkbox)
    if (onDeleteRow || onInfoRow || onHistoryRow || onCopyRow || onUpdateRow) {
      const hasActionsWithoutSelect = onDeleteRow || onInfoRow || onHistoryRow || onCopyRow || onUpdateRow;
      if (hasActionsWithoutSelect) {
        updateColumns.push({
          id: 'actions',
          label: 'Actions',
          width: widthActions > 70 ? widthActions : 70,
          alignHead: 'center',
          stickyCss: isStickyActions ? { right: 0 } : undefined,
          render: (row, index) => {
            const disabled = onDisabled ? onDisabled(row, index) : { ...DISABLED_DEFAULT };
            const disabledByParent = disabled.DISABLED_ROW || disabled.DISABLED_ALL_ACTIONS;

            return (
              <StackRowAlignJustCenter gap={2}>
                {onDeleteRow && (
                  <ButtonIconElement
                    icon="delete"
                    onClick={() => onDeleteRow(row, index)}
                    disabled={disabledByParent || disabled.DELETE}
                    color="error"
                    variant="outlined"
                  />
                )}
                {onInfoRow && (
                  <ButtonIconElement
                    icon="view_cozy"
                    onClick={() => onInfoRow(row, index)}
                    disabled={disabledByParent || disabled.INFO}
                    color="info"
                    variant="outlined"
                  />
                )}
                {onHistoryRow && (
                  <ButtonIconElement
                    icon="source_notes"
                    onClick={() => onHistoryRow(row, index)}
                    disabled={disabledByParent || disabled.HISTORY}
                    color="warning"
                    variant="outlined"
                  />
                )}
                {onCopyRow && (
                  <ButtonIconElement
                    icon="content_copy"
                    onClick={() => {
                      onCopyRow(row, index);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    disabled={disabledByParent || disabled.COPY}
                    color="primary"
                    variant="outlined"
                  />
                )}
                {onUpdateRow && (
                  <ButtonIconElement
                    icon="edit_document"
                    onClick={() => {
                      onUpdateRow(row, index);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    disabled={disabledByParent || disabled.UPDATE}
                    color="success"
                    variant="outlined"
                  />
                )}
              </StackRowAlignJustCenter>
            );
          },
        });
      }
    }

    return updateColumns;
  }, [initialColumns, onSelectRow, onDeleteRow, onInfoRow, onHistoryRow, onCopyRow, onUpdateRow]);

  return (
    <TableContainerPart sx={sx}>
      <Table sx={{ height: loading || rows.length === 0 ? '100%' : 'none', borderCollapse: 'separate !important' }}>
        <TableHeadPart columns={columns} sx={sxHead} onSelectAllRow={onSelectAllRow} />
        <TableBody sx={sxBody}>
          {loading ? (
            <TableRow>
              <TableCell colSpan={columns.length}>
                <LoadingComponent />
              </TableCell>
            </TableRow>
          ) : rows.length ? (
            rows.map((row, index) => {
              const disabled = onDisabled ? onDisabled(row, index) : { ...DISABLED_DEFAULT };

              if (rowSpanProperty) {
                const rowSpan = (row as any)[rowSpanProperty].length;
                return (row as any)[rowSpanProperty].map((item: any, indexI: number) => {
                  return (
                    <Fade in={true} key={`${index}-${indexI}`} timeout={index * 120}>
                      <TableRow
                        hover
                        tabIndex={-1}
                        key={`${index}-${indexI}`}
                        onClick={() => onClickRow && onClickRow(row, index)}
                        sx={getStyleRow(Boolean(onClickRow), palette, index, sxRow, indexLoadingRow)}
                      >
                        {columns.map((column) => {
                          if (column.isRowSpan) {
                            if (indexI !== 0) return null;
                            return (
                              <TableCell
                                key={column.id}
                                align={column.align}
                                rowSpan={rowSpan}
                                sx={getStyleCell(column, palette, disabled.DISABLED_ROW)}
                              >
                                {column.render ? column.render(row, index) : (row as any)[column.id]}
                              </TableCell>
                            );
                          } else
                            return (
                              <TableCell
                                key={column.id}
                                align={column.align}
                                sx={getStyleCell(column, palette, disabled.DISABLED_ROW)}
                              >
                                {column.render
                                  ? column.render(item, indexI)
                                  : column.id
                                      .split('.')
                                      .slice(1)
                                      .reduce((obj: any, key) => obj?.[key], item)}
                              </TableCell>
                            );
                        })}
                      </TableRow>
                    </Fade>
                  );
                });
              } else
                return (
                  <Fade in={true} key={index} timeout={index * 120}>
                    <TableRow
                      hover
                      tabIndex={-1}
                      key={index}
                      onClick={() => onClickRow && onClickRow(row, index)}
                      sx={getStyleRow(Boolean(onClickRow), palette, index, sxRow, indexLoadingRow)}
                    >
                      {columns.map((column) => {
                        return (
                          <TableCell
                            key={column.id}
                            align={column.align}
                            sx={getStyleCell(column, palette, disabled.DISABLED_ROW)}
                          >
                            {column.render ? column.render(row, index) : (row as any)[column.id]}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  </Fade>
                );
            })
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length}>
                <EmptyComponent />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainerPart>
  );
};
