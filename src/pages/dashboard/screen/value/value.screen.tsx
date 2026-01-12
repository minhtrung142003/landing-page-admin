import React, { useState } from "react";
import { Stack } from "@mui/material";
import { GetListValueDto } from "../../../../apis/value/value.interface";
import { PAGE_TAKE_DEFAULT } from "../../../../common/constant/page-take.constant";
import { ValueScreenViews } from "./value.enum";
import { ValueGlobalState } from "./value.interface";
import { ValueListPart } from "./parts/value-list/value-list.part";
import { ValueCreatePart } from "./parts/value-create/value-create.part";
import { ValueUpdatePart } from "./parts/value-update/value-update.part";
export interface ValueScreenProps {}

export const ValueScreen: React.FC<ValueScreenProps> = ({}) => {
  const [screenState, setScreenState] = useState<ValueGlobalState>({
    view: ValueScreenViews.LIST,
    params: PAGE_TAKE_DEFAULT as GetListValueDto,
    valueId: "",
  });

  return (
    <Stack>
      {screenState.view === ValueScreenViews.CREATE && (
        <ValueCreatePart
          screenState={screenState}
          setScreenState={setScreenState}
        />
      )}

      {screenState.view === ValueScreenViews.UPDATE && (
        <ValueUpdatePart
          screenState={screenState}
          setScreenState={setScreenState}
        />
      )}

      <ValueListPart
        screenState={screenState}
        setScreenState={(params) =>
          setScreenState((prev) => ({
            ...prev,
            ...(params as Partial<ValueGlobalState>),
          }))
        }
      />
    </Stack>
  );
};
