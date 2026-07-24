import classNames from "classnames";
import "./styles.less";
import { ITextMarquee } from "./types";

import React from "react";
export * from "./types";

/**
 * TextMarquee
 * @example
 *   <TextMarquee>TextMarquee</TextMarquee>
 * @returns retorna um JSX.Element.
 */

export function TextMarquee({
  dataComponent = "TextMarquee",
  className,
  dataTestId,
  ...props
}: ITextMarquee) {
  const inspectClassName = classNames("TextMarquee-Picpay", className);

  return (
    <p
      className={inspectClassName}
      data-component={dataComponent}
      data-testid={dataTestId}
      {...props}
    />
  );
}
