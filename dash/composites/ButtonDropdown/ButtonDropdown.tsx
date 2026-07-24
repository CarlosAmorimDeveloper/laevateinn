import { FeedbackInfo, PointerDown } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { forwardRef } from "react";
import Select, {
  components,
  createFilter,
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
      <PointerDown.Web width={10} height={10} fill="#000" />
    </components.DropdownIndicator>
  );
};

const IndicatorSeparator = ({ innerProps }: IndicatorSeparatorProps) => {
  return <span {...innerProps} />;
};

/**
 * ButtonDropdown
 * @example
 * <ButtonDropdown
 *  leftIcon= {<Rocket.Web width={16} height={16} fill="#000000" /> }
 * />

 * @leftIcon atributo do tipo ReactNode. Icone opcional a esquerda.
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
      leftIcon,
      options,
      defaultValue,
      name,
      matchFrom = "any",
      dataTestId,
      ...props
    }: IButtonDropdown,
    ref: React.Ref<any>
  ) => {
    const inpectClassName = classNames(
      "ButtonDropdown-Dash",
      { error },
      className
    );
    const inpectClassNameSelect = classNames("ButtonDropdown", { error });
    // const Control = ({ children, ...props }: ControlProps) => (
    //   <components.Control {...props}>
    //     <></> {leftIcon} {children}
    //   </components.Control>
    // );

    return (
      <Box className={inpectClassName} data-testid={dataTestId}>
        <Select
          ref={ref}
          options={options}
          filterOption={createFilter({ matchFrom })}
          isSearchable={false}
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
          <Box className="ds-box">
            <FeedbackInfo.Web fill="red" height={16} width={16} />
            <Text className="ds-assistivetext">{error}</Text>
          </Box>
        ) : (
          <Box className="ds-box">
            <Text className="ds-assistivetext">{title}</Text>
          </Box>
        )}
      </Box>
    );
  }
);
