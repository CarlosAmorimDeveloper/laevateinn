import classNames from "classnames";
import { forwardRef, useCallback, useEffect, useState } from "react";
import { MaskedInput } from "rsuite";
import { Danger } from "@laevateinn/temple/picpay";
import { TextInputCenteredProps } from "../../../types/TextInputCentered";
import { IEvent } from "../../../types/event";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Input } from "../../../src/components/primitives/Input";
import { Text } from "../../../src/components/primitives/Text";
import { Button } from "../Button/Button";
import "./styles.less";

/**
 * TextInputCentered
 * @example
 * <TextInputCentered
      loading={false}
      error={false}
      value="R$ 50,00"
      descriptionError="Opa! Digite um valor maior ou igual à R$ 10,00"
      leftIcon={<Minus.Web fill="#333333" height={29} width={12} />}
      onClickLeftIcon={() => {}}
      rightIcon={<Plus.Web fill="#238662" height={29} width={17} />}
      onClickRightIcon={() => {}}
  />


 * @param loading atributo do tipo boolean.
 * @param error atributo do tipo boolean.
 * @param value atributo do tipo string.
 * @param descriptionError atributo do tipo string.
 * @param leftIcon atributo do tipo JSX.Element.
 * @param onClickLeftIcon atributo do tipo MouseEventHandler.
 * @param rightIcon atributo do tipo JSX.Element.
 * @param onClickRightIcon atributo do tipo MouseEventHandler.
 * @returns retorna um JSX.Element.
 */

export const TextInputCentered = forwardRef(
  (
    {
      className,
      dataComponent = "TextInputCentered",
      loading,
      descriptionError,
      error,
      leftIcon,
      onClickLeftIcon,
      rightIcon,
      onClickRightIcon,
      placeholder,
      value,
      type = "text",
      inputMaskProps,
      dataTestId,
      ...props
    }: TextInputCenteredProps,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const [focused, setFocused] = useState(false);
    const [withText, setWithText] = useState(Boolean(value));
    const inspectClassName = classNames("TextInputCentered-Picpay", className, {
      withText,
      focused,
      error,
      loading,
    });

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
            <Skeleton className="ds-input-loading" />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          data-testid={dataTestId}
          className={inspectClassName}
        >
          <Box className="ds-head">
            {onClickLeftIcon && (
              <Button
                className="ds-button"
                data-testid="text-input-click-left-icon"
                onClick={onClickLeftIcon}
              >
                {leftIcon}
              </Button>
            )}

            <Box className="ds-container">
              <Box className="ds-input-container">{renderInput()}</Box>
            </Box>

            {onClickRightIcon && (
              <Button
                className="ds-button"
                data-testid="text-input-click-right-icon"
                onClick={onClickRightIcon}
              >
                {rightIcon}
              </Button>
            )}
          </Box>
          {renderFooter()}
        </Box>
      );
    }, [
      dataComponent,
      dataTestId,
      inspectClassName,
      leftIcon,
      loading,
      onClickLeftIcon,
      onClickRightIcon,
      renderFooter,
      renderInput,
      rightIcon,
    ]);

    return renderContent();
  }
);
