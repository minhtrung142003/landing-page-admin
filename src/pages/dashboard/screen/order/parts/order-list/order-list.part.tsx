import { Typography } from "@mui/material";
import React from "react";
import { PaginationElement } from "../../../../../../components/elements/pagination/pagination.element";
import { TextFieldSearchElement } from "../../../../../../components/elements/text-field/text-field-search.element";
import { TextFieldSelectSearchElement } from "../../../../../../components/elements/text-field/text-field-select-search.element";
import { WrapperElement } from "../../../../../../components/elements/wrapper/wrapper.element";
import { StackRow } from "../../../../../../components/styles/stack.style";
import { Column } from "../../../../../../components/table/table.interface";
import { PAGE_TAKE_DEFAULT } from "../../../../../../common/constant/page-take.constant";
import { TableComponent } from "../../../../../../components/table/table.component";

interface IData {
  title: string;
  code: string;
}
const data = [
  {
    title: "test",
    code: "abcd",
  },
];
const columns: Column<IData>[] = [
  {
    id: "code",
    label: "SO",
    width: 100,
    alignHead: "left",
    render: (e) => <Typography>{e.code}</Typography>,
  },
  {
    id: "title",
    label: "SO",
    width: 100,
    alignHead: "left",
    render: (e) => <Typography>221221</Typography>,
  },
];

interface OrderListPartProps {
  screenState: any;
  setScreenState: any;
}

export const OrderListPart: React.FC<OrderListPartProps> = ({
  screenState,
  setScreenState,
}) => {
  return (
    <React.Fragment>
      <WrapperElement
        label="DANH SÁCH ĐƠN HÀNG"
        direction="column"
        iconLabel="format_list_bulleted"
        nodeLabel={
          <StackRow
            sx={{ alignItems: "center", "& > div": { width: "180px" } }}
          >
            <PaginationElement
              page={screenState.params.page}
              take={screenState.params.take}
              total={20}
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

            <TextFieldSelectSearchElement
              label="Yêu cầu báo giá"
              value={screenState.params.formulaPriceStatus}
              onChange={(event) =>
                setScreenState({
                  ...screenState,
                  params: {
                    ...screenState.params,
                    ...PAGE_TAKE_DEFAULT,
                    formulaPriceStatus: event.target.value,
                  },
                })
              }
              options={[]}
            />
          </StackRow>
        }
      >
        <TableComponent rows={data} columns={columns} />
      </WrapperElement>
    </React.Fragment>
  );
};
