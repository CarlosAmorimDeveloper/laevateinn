import classNames from "classnames";
import { forwardRef, useCallback, useEffect, useState } from "react";
import { MaskedInput } from "rsuite";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Input } from "../../../src/components/primitives/Input";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { IEvent } from "../../../types/event";
import { InfoCircleRed } from "../../Icons";
import { Button } from "../Button";
import { TooltipRed } from "../TooltipRed";
import "./styles.less";
import { ITextInput } from "./types";
export * from "./types";

/**
 * TextInput
 * @example
 * <TextInput
 *  loading={false}
 *  error={false}
 *  hasIcon={true}
 *  tooltipContent=<Text>"Opa! Digite seu e-mail corretamente, use o @."</Text>
 *  placeholder="Digite seu email"
 *  onClickIcon={() => alert("Click")}
 *  onBlur={() => {}}
 *  onFocus={() => {}}
 *  subLabel="Email"
 *  tooltipDirection="right"
 * />

 * @param error atributo do tipo boolean.
 * @param hasIcon atributo do tipo boolean.
 * @param iconHeight atributo do tipo string ou number.
 * @param iconName atributo do tipo string.
 * @param iconWidth atributo do tipo string ou number.
 * @param loading atributo do tipo boolean.
 * @param onClickIcon atributo do tipo function.
 * @param option atributo do tipo boolean.
 * @param subLabel atributo do tipo string.
 * @param tooltipContent atributo do tipo ReactNode.
 * @param tooltipDirection atributo do tipo select.
 * @returns retorna um JSX.Element.
 */

export const TextInput = forwardRef(
  (
    {
      className,
      dataComponent = "TextInput",
      error,
      loading,
      onClickIcon,
      iconName = InfoCircleRed,
      iconHeight = 20,
      iconWidth = 20,
      value,
      type = "text",
      subLabel,
      hasIcon,
      tooltipContent,
      tooltipDirection = "right",
      inputMaskProps,
      dataTestId,
      ...props
    }: ITextInput,
    ref: React.Ref<HTMLInputElement>
  ) => {
    const [focused, setFocused] = useState(false);
    const [withText, setWithText] = useState(Boolean(value));
    const inspectClassName = classNames(
      "TextInput-Dash",
      { withText },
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
            data-testid={dataTestId}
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
        />
      );
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inputMaskProps, props, ref, type, value]);

    const renderButton = useCallback(() => {
      if (hasIcon) {
        return (
          <Button className="ds-button" onClick={onClickIcon} href="">
            <TooltipRed direction={tooltipDirection} content={tooltipContent}>
              <Image
                alt="-"
                src={iconName}
                height={iconHeight}
                width={iconWidth}
              />
            </TooltipRed>
          </Button>
        );
      }
    }, [
      hasIcon,
      iconHeight,
      iconName,
      iconWidth,
      onClickIcon,
      tooltipContent,
      tooltipDirection,
    ]);

    const renderContent = useCallback(() => {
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
          <Box className="ds-head">
            <Box className="ds-container">{renderInput()}</Box>
          </Box>
          <Box className="ds-container-button">{renderButton()}</Box>
          {Boolean(subLabel) && (
            <Text data-testid={dataTestId} className="ds-sub-label">
              {subLabel}
            </Text>
          )}
        </Box>
      );
    }, [
      dataComponent,
      dataTestId,
      inspectClassName,
      loading,
      renderButton,
      renderInput,
      subLabel,
    ]);

    return renderContent();
  }
);
