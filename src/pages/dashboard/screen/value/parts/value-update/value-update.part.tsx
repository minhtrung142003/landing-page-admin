import { Fade, Stack } from "@mui/material";
import { Form, Formik, FormikHelpers } from "formik";
import React, { useState } from "react";
import useSWR from "swr";
import { ValueScreenViews } from "../../value.enum";
import { ValueGlobalState } from "../../value.interface";
import { valueApi } from "../../../../../../apis";
import { ValueStatus } from "../../../../../../apis/value/value.enum";
import { UpdateValueDto } from "../../../../../../apis/value/value.interface";
import { PADDING_GAP_LAYOUT } from "../../../../../../common/constant/style.constant";
import { getErrorMessage } from "../../../../../../common/utils/string.utils";
import { ButtonElement } from "../../../../../../components/elements/button/button.element";
import { TextFieldSelectElement } from "../../../../../../components/elements/text-field/text-field-select.element";
import { TextFieldUploadImageElement } from "../../../../../../components/elements/text-field/text-field-upload-image.element";
import { TextFieldElement } from "../../../../../../components/elements/text-field/text-field.element";
import { WrapperElement } from "../../../../../../components/elements/wrapper/wrapper.element";
import {
  StackRow,
  StackRowJustBetween,
} from "../../../../../../components/styles/stack.style";
import {
  useSnackbar,
  SnackbarType,
} from "../../../../../../hooks/use-snackbar.hook";
import { validationSchema } from "../../../../../auth/auth.constant";

export interface ValueUpdatePartProps {
  screenState: ValueGlobalState;
  setScreenState: React.Dispatch<React.SetStateAction<ValueGlobalState>>;
}
export const ValueUpdatePart: React.FC<ValueUpdatePartProps> = ({
  screenState,
  setScreenState,
}) => {
  const { showSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);
  const { data: value, isLoading } = useSWR(
    "value/" + screenState.valueId,
    async () => await valueApi.getValue(screenState.valueId),
    { revalidateOnFocus: false }
  );
  const initialValues = value as UpdateValueDto;

  const onSubmit = async (
    values: UpdateValueDto,
    { resetForm }: FormikHelpers<UpdateValueDto>
  ) => {
    setLoading(true);
    try {
    //   if (values.image && typeof values.image !== "string") {
    //     const logoFile = await fileApi.createFile({
    //       file: values.image,
    //       type: FileType.IMAGE,
    //       isOverwrite: true,
    //     });
    //     values.image = logoFile.url as string;
    //   }
      const updateValueDto: UpdateValueDto = {
        ...values,
      };

      await valueApi.updateValue(screenState.valueId, updateValueDto);
      showSnackbar({
        message: "Cập nhật giá trị thành công",
        type: SnackbarType.SUCCESS,
      });
      setScreenState({ ...screenState, view: ValueScreenViews.LIST });
      resetForm();
    } catch (error) {
      showSnackbar({
        message: getErrorMessage(error),
        type: SnackbarType.ERROR,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <WrapperElement
      iconLabel="auto_stories"
      label="CẬP NHẬT MÀU"
      loading={isLoading}
    >
      <Formik<UpdateValueDto>
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        validateOnChange={false}
        enableReinitialize
      >
        {({ values, errors, touched, handleChange, setFieldValue }) => {
          return (
            <Form>
              <Fade in timeout={300}>
                <Stack sx={{ gap: PADDING_GAP_LAYOUT, pt: 2 }}>
                  <StackRow
                    sx={{
                      justifyContent: "space-between",
                      gap: PADDING_GAP_LAYOUT,
                    }}
                  >
                    <TextFieldElement
                      name="value"
                      label="Tên màu"
                      value={values.value}
                      onChange={handleChange}
                      error={
                        touched.value && (errors.value as string | undefined)
                      }
                    />
                    <TextFieldElement
                      name="code"
                      label="Mã màu"
                      value={values.code}
                      onChange={handleChange}
                      error={
                        touched.code && (errors.code as string | undefined)
                      }
                    />
                  </StackRow>
                  <StackRow
                    sx={{
                      justifyContent: "space-between",
                      gap: PADDING_GAP_LAYOUT,
                    }}
                  >
                    <TextFieldSelectElement
                      name="status"
                      label="Trạng thái"
                      value={values.status}
                      onChange={(e) => setFieldValue("status", e.target.value)}
                      options={Object.values(ValueStatus).filter(
                        (item) => item !== ValueStatus.DELETED
                      )}
                      error={
                        touched.status && (errors.status as string | undefined)
                      }
                    />
                  </StackRow>
                  <StackRowJustBetween>
                    {/* <TextFieldUploadImageElement
                      name="image"
                      label="Hình ảnh"
                      value={values.image}
                      onChange={handleChange}
                      error={
                        touched.image && (errors.image as string | undefined)
                      }
                      sx={{ flex: 0.5 }}
                      accept=".jpg,.jpeg,.png,.gif,.bmp, .webp, .svg"
                    /> */}
                    <StackRow sx={{ flex: 0.3, alignItems: "flex-end" }}>
                      <ButtonElement
                        variant="outlined"
                        content="Huỷ"
                        onClick={() =>
                          setScreenState({
                            ...screenState,
                            view: ValueScreenViews.LIST,
                          })
                        }
                      />
                      <ButtonElement
                        loading={loading}
                        content="Cập nhật"
                        type="submit"
                        disabled={
                          initialValues?.value === values?.value &&
                          initialValues?.code === values?.code &&
                          initialValues?.status === values?.status &&
                          initialValues?.image === values?.image
                        }
                      />
                    </StackRow>
                  </StackRowJustBetween>
                </Stack>
              </Fade>
            </Form>
          );
        }}
      </Formik>
    </WrapperElement>
  );
};
