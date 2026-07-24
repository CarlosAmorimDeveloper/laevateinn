import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { CheckboxCircle } from "../CheckboxCircle/CheckboxCircle";
import "./styles.less";
import { ISelectionButton } from "./types";
export * from "./types";

/**
 * SelectionButton
 * @example
 *  <SelectionButton
        title='Pessoa solteira'
        valueCheck={value}
        onChangeCheck={(item) => setValue(item)}
        loading={true}
    />
 * @param title atributo do tipo string para o texto.
 * @param valueCheck atributo do tipo boolean para o check.
 * @param onChangeCheck atributo do tipo function para o check.
 * @param onClick atributo do tipo function. Por padrão associa ao onChange.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function SelectionButton({
  dataComponent = "SelectionButton",
  className,
  error,
  loading = false,
  title,
  valueCheck = false,
  onChangeCheck,
  onClick = () => onChangeCheck(!valueCheck),
  dataTestId,
}: ISelectionButton) {
  const inspectClassName = classNames(
    "SelectionButton-Picpay",
    { loading },
    className
  );

  const renderContent = React.useCallback(() => {
    if (loading) {
      return (
        <Box className={inspectClassName} data-testid={dataTestId}>
          <Skeleton className="ds-loading-content" />
        </Box>
      );
    } else {
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
          onClick={(e) => {
            onChangeCheck(!valueCheck);
            onClick(e);
          }}
        >
          <CheckboxCircle checked={valueCheck} disabled />
          {Boolean(title) && <Text>{title}</Text>}
        </Box>
      );
    }
  }, [
    loading,
    inspectClassName,
    dataTestId,
    dataComponent,
    valueCheck,
    title,
    onChangeCheck,
    onClick,
  ]);

  return (
    <>
      {error ? <Text data-testid={dataTestId}>{error}</Text> : renderContent()}
    </>
  );
}
