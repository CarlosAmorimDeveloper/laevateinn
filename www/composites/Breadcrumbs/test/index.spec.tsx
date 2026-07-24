import renderer from "react-test-renderer";
import { Breadcrumbs } from "../Breadcrumbs";

describe("Breadcrumbs", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Breadcrumbs>
          <a href="/route">Route</a>
          <a href="/route2">Route2</a>
          <a href="/route3">Route3</a>
        </Breadcrumbs>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
