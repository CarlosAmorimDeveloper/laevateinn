import renderer from "react-test-renderer";
import { DrawerModal } from "..";
import { Box } from "../../../../src/components/primitives/Box";

describe("DrawerModal", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <DrawerModal isOpen={true}>
          <Box>DrawerModal</Box>
        </DrawerModal>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
