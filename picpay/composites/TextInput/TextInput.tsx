import { Danger, FeedbackInfo } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import { forwardRef, useCallback, useEffect, useState } from "react";
import { MaskedInput } from "rsuite";
import { Box } from "../../../src/components/primitives/Box";
import { Input } from "../../../src/components/primitives/Input";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { IEvent } from "../../../types/event";
import { Button } from "../Button/Button";
import "./styles.less";
import { ITextInput } from "./types";

import React from "react";
export * from "./types";

/**
 * TextInput
 * @example
 * <TextInput
 *      descriptionError="Opa! Digite uma assinatura com todos os requisitos para continuar"
 *      subLabel="Opcional"
 *      error={false}
 *      hidePassword={false}
 *      loading={false}
 *      option={false}
 *      placeholder= "Digite seu email"
 * />


 * @param descriptionError atributo do tipo string.
 * @param subLabel atributo do tipo string.
 * @param icon atributo do tipo JSX.Element.
 * @param onClickIcon atributo do tipo function.
 * @param option atributo do tipo boolean.
 * @param placeholder atributo do tipo string.
 * @param error atributo do tipo boolean.
 * @param loading atributo do tipo boolean.
 * @param title DEPRECATED Utilizar placeholder.
 * @returns retorna um JSX.Element.
 */

export const TextInput = forwardRef(
  (
    {
      className,
      dataComponent = "TextInput",
      descriptionError,
      error,
      loading,
      onClickIcon,
      icon = <FeedbackInfo.Web fill="#486DE8" height={20} width={20} />,
      placeholder,
      value,
      type = "text",
      subLabel,
      inputMaskProps,
      dataTestId,
      // showFooter = false,
      ...props
    }: ITextInput,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const [focused, setFocused] = useState(false);
    const [withText, setWithText] = useState(Boolean(value));
    const inspectClassName = classNames(
      "TextInput-Picpay",
      { withText, withPlaceholder: placeholder },
      className,
      {
        focused,
        error,
        loading,
        subLabel,
      }
    );

    useEffect(() => {
      setWithText(Boolean(value));
    }, [value]);

    const onBlur = (event: IEvent) => {
      setWithText(Boolean(event.target.value));
      setFocused(false);
      if (props?.onBlur) {
        props.onBlur(event);
      }
    };

    const onFocus = (event: IEvent) => {
      setWithText(Boolean(event.target.value));
      setFocused(true);
      if (props?.onFocus) {
        props.onFocus(event);
      }
    };

    const renderInput = useCallback(() => {
      if (inputMaskProps) {
        return (
          <MaskedInput
            mask={inputMaskProps.mask}
            className="ds-input"
            ref={ref}
            type={type}
            value={inputMaskProps.value}
            {...inputMaskProps}
            onChange={(value, event) => {
              setWithText(Boolean(event.target.value));
              if (inputMaskProps?.onChange) {
                inputMaskProps.onChange(value, event);
              }
            }}
            onFocus={onFocus}
            onBlur={onBlur}
            data-testid={dataTestId}
          />
        );
      }
      return (
        <Input
          className="ds-input"
          ref={ref}
          type={type}
          value={value}
          {...props}
          onChange={(event) => {
            setWithText(Boolean(event.target.value));
            if (props?.onChange) {
              props.onChange(event);
            }
          }}
          onFocus={onFocus}
          onBlur={onBlur}
          data-testid={dataTestId}
        />
      );
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inputMaskProps, props, ref, type, value]);

    const renderFooter = useCallback(() => {
      // if (showFooter) {
      //   return (
      //     <Box className="ds-footer">
      //       {Boolean(error) ? (
      //         <>
      //           <Image alt="-" src={Danger} height={20} width={20} />
      //           <Text className="ds-description-error">
      //             {Boolean(descriptionError) && descriptionError}
      //           </Text>
      //         </>
      //       ) : (
      //         <Box className="ds-empty-error" />
      //       )}
      //     </Box>
      //   );
      // }
      return (
        <>
          {Boolean(error) && (
            <Box className="ds-render-footer" data-testid={dataTestId}>
              <Danger.Web
                height={20}
                width={20}
                fill="#E62320"
                className="ds-icon-footer"
              />
              <Text className="ds-description-error">
                {Boolean(descriptionError) && descriptionError}
              </Text>
            </Box>
          )}
        </>
      );
    }, [error, dataTestId, descriptionError]);

    const renderContent = useCallback(() => {
      if (loading) {
        return (
          <Box className={inspectClassName} data-testid={dataTestId}>
            <Skeleton className="ds-skeleton" />
          </Box>
        );
      }
      return (
        <Box className={inspectClassName} data-testid={dataTestId}>
          <Box className={"ds-head"}>
            <Box className="ds-container">
              <Box className="ds-input-container">
                {Boolean(placeholder) && (
                  <Text className="placeholder">{placeholder}</Text>
                )}
                {renderInput()}
              </Box>
            </Box>
            {onClickIcon && (
              <Button
                className="ds-button"
                data-testid="text-input-click-icon"
                onClick={onClickIcon}
              >
                {Boolean(icon) && icon}
              </Button>
            )}
          </Box>
          {Boolean(subLabel) && (
            <Text className="ds-sub-label">{subLabel}</Text>
          )}
          {renderFooter()}
        </Box>
      );
    }, [
      dataTestId,
      icon,
      inspectClassName,
      loading,
      onClickIcon,
      placeholder,
      renderFooter,
      renderInput,
      subLabel,
    ]);

    return renderContent();
  }
);
