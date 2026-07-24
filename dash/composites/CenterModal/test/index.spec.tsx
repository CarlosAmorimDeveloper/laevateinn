import renderer from "react-test-renderer";
import { Box } from "../../../../src/components/primitives/Box";
import { CenterModal } from "../CenterModal";

describe("CenterModal", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <CenterModal isOpen={true}>
          <Box>CenterModal</Box>
        </CenterModal>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
