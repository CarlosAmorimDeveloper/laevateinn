import { Danger, EyeClosed, EyeOpen } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { forwardRef, useCallback, useEffect, useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Input } from "../../../src/components/primitives/Input";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { Button } from "../Button/Button";
import "./styles.less";
import { IInputVerify } from "./types";
export * from "./types";

/**
 * InputVerify
 * @example
 * <InputVerify
 *  dataComponent="InputVerify"
 *  loading={false}
 *  error={false}
 *  placeholder="Assinatura eletrônica"
 *  descriptionError="Opa! Digite uma assinatura com todos os requisitos para continuar"
 *  error={false}
 * />
 *
 * @param descriptionError atributo do tipo string.
 * @param error atributo do tipo boolean.
 * @param hidePassword atributo do tipo boolean.
 * @param loading atributo do tipo boolean.
 * @param placeholder atributo do tipo string.
 * @param title DEPRECATED Utilizar placeholder.
 * @returns retorna um JSX.Element.
 */

export const InputVerify = forwardRef(
  (
    {
      className,
      dataComponent = "InputVerify",
      descriptionError,
      error,
      hidePassword,
      loading,
      success,
      placeholder,
      value,
      type = "text",
      dataTestId,

      ...props
    }: IInputVerify,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const [focused, setFocused] = useState(false);
    const [withText, setWithText] = useState(Boolean(value));
    const [secureText, setSecureText] = useState(hidePassword);

    const inspectClassName = classNames(
      "InputVerify-Picpay",
      { withText, withPlaceholder: placeholder },
      className,
      {
        success,
        error,
        loading,
        focused,
      }
    );

    useEffect(() => {
      setWithText(Boolean(value));
    }, [value]);

    const renderEye = useCallback((secureText?: boolean) => {
      if (secureText) {
        return <EyeClosed.Web height={16} width={20} fill="#333333" />;
      }
      return <EyeOpen.Web height={16} width={20} fill="#333333" />;
    }, []);

    const renderContent = useCallback(
      (
        loading?: boolean,
        inspectClassName?: string,
        secureText?: boolean,
        ref?: React.Ref<HTMLInputElement>,
        props?: Omit<
          IInputVerify,
          | "dataComponent"
          | "descriptionError"
          | "error"
          | "hidePassword"
          | "loading"
          | "title"
        >,
        error?: boolean,
        descriptionError?: string
      ) => {
        if (loading) {
          return (
            <Box
              className={inspectClassName}
              data-component={dataComponent}
              data-testid={dataTestId}
            >
              <Skeleton className="ds-skeleton" />
            </Box>
          );
        }
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Box className={"ds-head"}>
              <Box className="ds-container">
                {Boolean(placeholder) && (
                  <Text className="placeholder">{placeholder}</Text>
                )}
                <Box className="ds-input-container">
                  <Input
                    className="ds-input"
                    type={secureText ? "text" : "password"}
                    ref={ref}
                    {...props}
                    onChange={(event) => {
                      setWithText(Boolean(event.target.value));
                      if (props?.onChange) {
                        props.onChange(event);
                      }
                    }}
                    onFocus={(event) => {
                      setWithText(Boolean(event.target.value));
                      setFocused(true);
                      if (props?.onFocus) {
                        props.onFocus(event);
                      }
                    }}
                    onBlur={(event) => {
                      setWithText(Boolean(event.target.value));
                      setFocused(false);
                      if (props?.onBlur) {
                        props.onBlur(event);
                      }
                    }}
                  />
                </Box>
              </Box>
              <Button
                className="ds-button"
                onClick={() => setSecureText(!secureText)}
              >
                {renderEye(secureText)}
              </Button>
            </Box>
            {Boolean(error) && (
              <Box className="ds-footer">
                <Danger.Web height={20} width={20} fill="#E62320" />
                <Text className="ds-descriptionError">
                  {Boolean(descriptionError) && descriptionError}
                </Text>
              </Box>
            )}
          </Box>
        );
      },
      [dataComponent, dataTestId, placeholder, renderEye]
    );

    return renderContent(
      loading,
      inspectClassName,
      secureText,
      ref,
      props,
      error,
      descriptionError
    );
  }
);
