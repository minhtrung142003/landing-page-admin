import React, { useState } from "react";
import useSWR from "swr";
import { Column } from "../../../../../../components/table/table.interface";
import { valueApi } from "../../../../../../apis";
import { Value } from "../../../../../../apis/value/value.entities";
import { PAGE_TAKE_DEFAULT } from "../../../../../../common/constant/page-take.constant";
import { ImageSizeType } from "../../../../../../components/elements/image/image.enum";
import { PaginationElement } from "../../../../../../components/elements/pagination/pagination.element";
import { TextFieldSearchElement } from "../../../../../../components/elements/text-field/text-field-search.element";
import { WrapperElement } from "../../../../../../components/elements/wrapper/wrapper.element";
import { StackRow } from "../../../../../../components/styles/stack.style";
import { TableComponent } from "../../../../../../components/table/table.component";
import { ValueGlobalState } from "../../value.interface";
import { TagCommonComponent } from "../../../../../../components/tag/tag-common.component";
import { ImageContentTimeComponent } from "../../../../../../components/elements/image/image-content-time.component";
import { ButtonIconElement } from "../../../../../../components/elements/button/button-icon.element";
import { ValueScreenViews } from "../../value.enum";
import { DialogElement } from "../../../../../../components/elements/dialog/dialog.element";
import { Typography } from "@mui/material";
import { getErrorMessage } from "../../../../../../common/utils/string.utils";
import {
  SnackbarType,
  useSnackbar,
} from "../../../../../../hooks/use-snackbar.hook";

const columns: Column<Value>[] = [
  {
    id: "value",
    label: "Thông tin",
    alignHead: "left",
    render: (value) => (
      <ImageContentTimeComponent
        content={`${value.code} - ${value.value}`}
        url={value.image}
        time={value.createdAt}
        sizeType={ImageSizeType.CIRCLE}
      />
    ),
  },
  {
    id: "status",
    label: "Trạng thái",
    alignHead: "center",
    width: 140,
    render: (value) => <TagCommonComponent content={value.status} />,
  },
];

interface ValueListPartProps {
  screenState: ValueGlobalState;
  setScreenState: React.Dispatch<React.SetStateAction<ValueGlobalState>>;
}

export const ValueListPart: React.FC<ValueListPartProps> = ({
  screenState,
  setScreenState,
}) => {
  // hook
  const { showSnackbar } = useSnackbar();

  // state
  const [openDiaDel, setOpenDiaDel] = useState<{
    data?: Value;
    toggle: boolean;
  }>({ toggle: false });
  const [loadingDel, setLoadingDel] = useState(false);

  // function
  const { data, isLoading, mutate } = useSWR(
    "value" +
      JSON.stringify(screenState.params) +
      JSON.stringify(screenState.view),
    async () => {
      const params = { ...screenState.params };
      return await valueApi.getListValue(params);
    },
    { keepPreviousData: true, revalidateOnFocus: false }
  );

  return (
    <React.Fragment>
      <WrapperElement
        label="DANH SÁCH MÀU"
        direction="row"
        iconLabel="format_list_bulleted"
        nodeLabel={
          <StackRow
            sx={{ alignItems: "center", "& > div": { width: "170px" } }}
          >
            <PaginationElement
              page={screenState.params.page}
              take={screenState.params.take}
              total={data?.total}
              onChange={(pagination) =>
                setScreenState({
                  ...screenState,
                  params: { ...screenState.params, ...pagination },
                })
              }
            />
            <TextFieldSearchElement
              onChange={(event) =>
                setScreenState({
                  ...screenState,
                  params: {
                    ...screenState.params,
                    ...PAGE_TAKE_DEFAULT,
                    search: event.target.value,
                  },
                })
              }
            />
            <ButtonIconElement
              icon="add"
              variant="outlined"
              disabled={screenState.view === ValueScreenViews.CREATE}
              onClick={() =>
                setScreenState({
                  ...screenState,
                  view: ValueScreenViews.CREATE,
                })
              }
            />
          </StackRow>
        }
      >
        <TableComponent
          rows={data?.list}
          columns={columns}
          loading={isLoading}
          onUpdateRow={(row) => {
            setScreenState({
              ...screenState,
              view: ValueScreenViews.UPDATE,
              valueId: row.id,
            });
          }}
          onDeleteRow={(row) => setOpenDiaDel({ data: row, toggle: true })}
        />
      </WrapperElement>

      {openDiaDel && (
        <DialogElement
          open={openDiaDel.toggle}
          onClose={() => setOpenDiaDel({ toggle: false })}
          label={"XÁC NHẬN XÓA GIÁ TRỊ"}
          nodeContent={
            <Typography>{`Bạn có chắc chắn muốn xóa giá trị ${openDiaDel?.data?.value}?`}</Typography>
          }
          buttonLeft={{
            content: "Huỷ",
            onClick: () => setOpenDiaDel({ toggle: false }),
            variant: "outlined",
          }}
          buttonRight={{
            content: "Xoá",
            color: "error",
            loading: loadingDel,
            onClick: async () => {
              setLoadingDel(true);
              try {
                await valueApi.deleteValue(openDiaDel.data?.id || "");
                mutate();
                setOpenDiaDel({ toggle: false });
                setScreenState({
                  ...screenState,
                  view: ValueScreenViews.LIST,
                });
                showSnackbar({
                  message: "Xoá giá trị thành công!",
                  type: SnackbarType.SUCCESS,
                });
              } catch (error) {
                showSnackbar({
                  message: getErrorMessage(error),
                  type: SnackbarType.ERROR,
                });
              } finally {
                setLoadingDel(false);
              }
            },
          }}
        />
      )}
    </React.Fragment>
  );
};
