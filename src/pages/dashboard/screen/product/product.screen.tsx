import React, { useState } from "react";
import { Stack } from "@mui/material";
import { PAGE_TAKE_RELATIONS_DEFAULT } from "../../../../common/constant/page-take.constant";
import { OrderListPart } from "../order/parts/order-list/order-list.part";

export interface OrderScreenProps {}

export const OrderScreen: React.FC<OrderScreenProps> = ({}) => {
  const [screenState, setScreenState] = useState<any>({
    params: PAGE_TAKE_RELATIONS_DEFAULT as any,
    orderId: "",
  });
  return (
    <Stack>
      <OrderListPart
        screenState={screenState}
        setScreenState={setScreenState}
      />
    </Stack>
  );
};
