import { EditPencil } from "@laevateinn/temple/liga";
import renderer from "react-test-renderer";
import { Title } from "../Title";

describe("Title", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Title title="Contas Liga" alignChildren="space-between">
          <EditPencil.Web width={32} height={32} fill="#5C6E75" />
        </Title>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
