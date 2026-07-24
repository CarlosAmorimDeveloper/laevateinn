import { FIIs } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ListMarket } from "../ListMarket";

describe("ListMarket", () => {
  test("Component should render without data", () => {
    render(<ListMarket href="://" dataTestId="item-menu" />);
    expect(screen.getByTestId("item-menu")).toBeTruthy();
  });

  test("OnClick should be fired", () => {
    const handleClick = jest.fn();

    render(
      <ListMarket
        onClick={handleClick}
        href="://"
        dataTestId="item-menu-click"
      />
    );
    fireEvent.click(screen.getByTestId("item-menu-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <ListMarket
        iconName={FIIs.Outline}
        title="Flls"
        description="Fundos imobiliarios"
        onClick={handleClick}
        href="://"
      />
    ).root;
    expect(tree.props).toMatchObject({
      iconName: FIIs.Outline,
      title: "Flls",
      description: "Fundos imobiliarios",
      onClick: handleClick,
      href: "://",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ListMarket
          iconName={FIIs.Outline}
          title="Flls"
          description="Fundos imobiliarios"
          onClick={() => alert("Click")}
          href="://"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
