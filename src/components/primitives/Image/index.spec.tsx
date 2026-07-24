import renderer from "react-test-renderer";
import { Image } from ".";

describe("Image", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<Image src="https://create-react-app.dev/img/logo.svg" />)
      .toJSON();

    expect(tree).toMatchSnapshot();
  });
});
