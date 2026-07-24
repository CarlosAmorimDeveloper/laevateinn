import { Link } from "react-router-dom";
import { Breadcrumbs } from ".";

export const BreadcrumbsState = (): JSX.Element => {
  return (
    <Breadcrumbs>
      <Link to="/route">Lorem</Link>
      <Link to="/route2">Ipsum</Link>
      <Link to="/route3">Dolor sit amet</Link>
    </Breadcrumbs>
  );
};
