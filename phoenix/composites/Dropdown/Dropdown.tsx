import classNames from "classnames";
import { ButtonHTMLAttributes, LegacyRef } from "react";
import { Dropdown as RDropdown } from "rsuite";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Text } from "../../../src/components/primitives/Text";
import { ChevronDownBlack } from "../../Icons";
import { IDropdown } from "./types";

import "./styles.less";
export * from "./types";

/**
 * Dropdown
 * @example
 *   <Dropdown
      filled
      options={StatusData}
      placeholder="selecione"
      label="Status"
      onSelect={(eventKey, event) => setSelect(eventKey)}
    />
 * @param options retorna um array de opções para exibição. Do tipo ("id" e "label")
 * @param placeholder exibição inicial do campo.
 * @param filled Se true, retornará o padrão de layout com fundo colorido.
 * @param label se FILLED === true, ixibirá informação de label do campo.
 * @param onSelect função de retorno do valor.
 * @returns retorna um JSX.Element.
 */

export function Dropdown({
  className,
  dataComponent = "Dropdown",
  filled = true,
  options,
  placeholder,
  label,
  dataTestId,
  ...props
}: IDropdown) {
  const inspectClassName = classNames("Dropdown-Phoenix", className);
  const inspectSelectClassName = classNames("ds-select", { filled });
  const inspectItemSelectClassName = classNames("dropdown-item", { filled });

  const renderDropdownMenu = (
    props: ButtonHTMLAttributes<HTMLButtonElement>,
    ref: LegacyRef<HTMLButtonElement> | undefined
  ) => {
    return (
      <button {...props} ref={ref} className={inspectSelectClassName}>
        <Text>{placeholder}</Text>
        <Image src={ChevronDownBlack} />
      </button>
    );
  };

  return (
    <Box className={inspectClassName} data-component={dataComponent}>
      <RDropdown
        renderToggle={renderDropdownMenu}
        data-testid={dataTestId}
        {...props}
      >
        {options?.map((item, index) => (
          <RDropdown.Item
            key={item.value}
            classPrefix={inspectItemSelectClassName}
            eventKey={item.label}
          >
            {item.label}
          </RDropdown.Item>
        ))}
      </RDropdown>
      {Boolean(filled) && Boolean(label) && (
        <Text className="ds-label">{label}</Text>
      )}
    </Box>
  );
}
