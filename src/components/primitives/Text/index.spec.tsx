import renderer from "react-test-renderer";
import { Text } from ".";

describe("Text", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<Text />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
