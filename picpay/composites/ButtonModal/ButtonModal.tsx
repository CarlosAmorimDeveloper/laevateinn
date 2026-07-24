import { PointerDown } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";

import React from "react";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { Button } from "../Button/Button";
import "./styles.less";
import { IButtonModal } from "./types";
export * from "./types";

/**
 * ButtonModal
 * @example
 *   <ButtonModal
  *    title= 'Tipo de ordem'
  *    label='Limitada'
     />
 * @param title Texto a ser apresentado
 * @param label valor do input
 * @returns retorna um JSX.Element.
 */

export function ButtonModal({
  className,
  dataComponent = "ButtonModal",
  label,
  title,
  disabled,
  loading = false,
  dataTestId,
  ...props
}: IButtonModal) {
  const inpectClassName = classNames(
    "ButtonModal-Picpay",
    { loading, disabled },
    className
  );

  if (loading) {
    return (
      <Box className={inpectClassName} data-testid={dataTestId}>
        <Skeleton className="ds-skeleton" />
      </Box>
    );
  }

  return (
    <Button
      className={inpectClassName}
      data-component={dataComponent}
      disabled={disabled}
      data-testid={dataTestId}
      {...props}
    >
      <Box className="ds-input">
        <Text className="ds-title">{title}</Text>
        <Text className="ds-label">{label}</Text>
      </Box>
      <Box className="ds-image">
        <PointerDown.Web fill="#000" width={12} height={6} />
      </Box>
    </Button>
  );
}
