import classNames from "classnames";
import { NavLink } from "react-router-dom";

import { ILink } from "./types";

import "./styles.less";

export * from "./types";

export function Link({
  href,
  children,
  className,
  dataTestId,
  ...props
}: ILink) {
  const inspectClassName = classNames("Link", className);
  const isExternalLink = href && href.includes("://");
  if (isExternalLink) {
    return (
      <a
        className={inspectClassName}
        href={href}
        data-testid={dataTestId}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <NavLink
      className={inspectClassName}
      to={href}
      data-testid={dataTestId}
      {...props}
    >
      {children}
    </NavLink>
  );
}
