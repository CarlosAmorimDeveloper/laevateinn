import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Navbar } from "../Navbar";
import { Box } from "../../../../src/components/primitives/Box";

describe("Navbar", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Navbar loading={false} asChild={false} hasIndicator={true}>
          <Box>Navbar</Box>
        </Navbar>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <Navbar dataTestId="navbar-loading" loading>
        <Box>Navbar</Box>
      </Navbar>
    );
    expect(screen.getAllByTestId("navbar-loading")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <Navbar asChild={false} hasIndicator={true} loading={false}>
        <Box>Navbar</Box>
      </Navbar>
    ).root;
    expect(tree.props).toMatchObject({
      asChild: false,
      hasIndicator: true,
      loading: false,
    });
  });
});
