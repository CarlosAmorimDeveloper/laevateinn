import { ChevronRight } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React from "react";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { Button } from "../Button/Button";
import "./styles.less";
import { IButtonSuitability } from "./types";
export * from "./types";

/**
 * ButtonSuitability
 * @example
 *   <ButtonSuitability>
 *      <Text>{title}</Text>
 *   </ButtonSuitability>
 * @param title atributo do tipo stirng.
 * @returns retorna um JSX.Element.
 */

export function ButtonSuitability({
  className,
  dataComponent = "ButtonSuitability",
  title,
  loading = false,
  dataTestId,
  ...props
}: IButtonSuitability) {
  const inpectClassName = classNames("ButtonSuitability-Picpay", className);
  if (loading) {
    return <Skeleton width="100%" height={50} data-testid={dataTestId} />;
  } else {
    return (
      <Button
        data-component={dataComponent}
        className={inpectClassName}
        data-testid={dataTestId}
        {...props}
      >
        <Text>{title}</Text>
        <ChevronRight.Web fill="#238662" width={16} height={17} />
      </Button>
    );
  }
}
