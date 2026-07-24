import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ItemMenu } from "../ItemMenu";

describe("ItemMenu", () => {
  test("Component should render without data", () => {
    render(<ItemMenu dataTestId="item-menu" />);
    expect(screen.getByTestId("item-menu")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(<ItemMenu loading dataTestId="item-menu-loading" />);
    expect(screen.getByTestId("item-menu-loading")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(<ItemMenu title="title" />).root;
    expect(tree.props).toMatchObject({
      title: "title",
    });
  });

  test("OnClick should be fired", () => {
    const handleClick = jest.fn();

    render(<ItemMenu onClick={handleClick} dataTestId="item-menu-click" />);
    fireEvent.click(screen.getByTestId("item-menu-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<ItemMenu title="title" />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
