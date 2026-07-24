import classNames from "classnames";
import { forwardRef } from "react";
import { ReactSVG } from "react-svg";
import { ISvg } from "./types";
import "./styles.less";

export * from "./types";

export const Svg = forwardRef<any, ISvg>(
  ({ className, src, ...props }, ref) => {
    const inspectClassName = classNames("Svg", className);
    return (
      <ReactSVG className={inspectClassName} src={src} {...props} ref={ref} />
    );
  }
);
