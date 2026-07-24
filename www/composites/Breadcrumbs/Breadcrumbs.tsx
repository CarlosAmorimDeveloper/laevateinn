import { Children } from "react";

import { BreadcrumbsProps } from "./types";
import "./styles.less";
export * from "./types";

/**
 * @example
 * <Breadcrumbs>
 *   <Link to="/route">Route</Link>
 *   <Link to="/route2">Route2</Link>
 *   <Link to="/route3">Route3</Link>
 * </Breadcrumbs>
 */
export const Breadcrumbs = ({
  children,
  dataTestId,
}: BreadcrumbsProps): JSX.Element => {
  const childrenInArray = Children.toArray(children);
  return (
    <nav className="ds-breadcrumbs-Institutional" data-testid={dataTestId}>
      {childrenInArray.map((element, index) => (
        <li key={index} className="ds-breadcrumb">
          {element}
        </li>
      ))}
    </nav>
  );
};
