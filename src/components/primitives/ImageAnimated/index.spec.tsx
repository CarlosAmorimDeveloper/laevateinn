import renderer from "react-test-renderer";
import { ImageAnimated } from ".";

describe("ImageAnimated", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ImageAnimated src="https://create-react-app.dev/img/logo.svg" />).toJSON();

    expect(tree).toMatchSnapshot();
  });
});
