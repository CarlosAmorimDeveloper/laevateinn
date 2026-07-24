import { Danger, PointerDown } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { forwardRef } from "react";
import Select, {
  components,
  CSSObjectWithLabel,
  DropdownIndicatorProps,
  IndicatorSeparatorProps,
} from "react-select";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IButtonDropdown } from "./types";
export * from "./types";

const DropdownIndicator = (props: DropdownIndicatorProps) => {
  return (
    <components.DropdownIndicator {...props}>
      <PointerDown.Web fill="#333333" width={10} height={6} />
    </components.DropdownIndicator>
  );
};

const IndicatorSeparator = ({ innerProps }: IndicatorSeparatorProps) => {
  return <span {...innerProps} />;
};

const customStyles = {
  dropdownIndicator: (
    provided: CSSObjectWithLabel,
    state: DropdownIndicatorProps
  ) => ({
    ...provided,
    transform: state.isFocused ? "rotate(180deg)" : "",
  }),
};

/**
 * ButtonDropdown
 * @example
 * <ButtonDropdown />

 * @options retorna as opções para selecionar.
 * @isMulti multi seletor.
 * @isSearchable retorna se pode ser pesquisavel.
 * @isDisabled desabilita dropdown.
 * @returns retorna um JSX.Element.
 */

export const ButtonDropdown = forwardRef(
  (
    {
      dataComponent = "ButtonDropdown",
      className,
      title,
      error,
      assistiveText,
      dataTestId,
      ...props
    }: IButtonDropdown,
    ref: React.Ref<any>
  ) => {
    const inpectClassName = classNames(
      "ButtonDropdown-Picpay",
      { error },
      className
    );
    const inpectClassNameSelect = classNames("ButtonDropdown", { error });

    return (
      <Box className={inpectClassName} data-testid={dataTestId}>
        <Box className="ds-dropdown-box-title">
          {Boolean(title) && <Text>{title}</Text>}
        </Box>
        <Select
          ref={ref}
          isSearchable={false}
          styles={customStyles}
          className="ButtonDropdown-container"
          classNamePrefix={inpectClassNameSelect}
          components={{ DropdownIndicator, IndicatorSeparator }}
          data-component={dataComponent}
          theme={(theme) => ({
            ...theme,
            borderRadius: 0,
            colors: {
              ...theme.colors,
              primary25: "transparent",
              primary50: "transparent",
              primary: "#fff",
            },
          })}
          blurInputOnSelect
          {...props}
        />
        {Boolean(error) ? (
          <Box className="ds-box-error">
            <Danger.Web fill="#E62320" width={20} height={20} />
            <Text className="ds-assistivetext">{error}</Text>
          </Box>
        ) : (
          <Text className="ds-assistivetext">{assistiveText}</Text>
        )}
      </Box>
    );
  }
);
