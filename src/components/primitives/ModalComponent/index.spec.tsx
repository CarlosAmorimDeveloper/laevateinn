import renderer from "react-test-renderer";
import { ModalComponent } from ".";
import { Box } from "../../primitives/Box";

describe("ModalComponent", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ModalComponent isOpen={true}>
          <Box>ModalComponent</Box>
        </ModalComponent>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
