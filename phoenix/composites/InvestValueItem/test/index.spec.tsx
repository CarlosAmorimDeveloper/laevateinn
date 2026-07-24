import { ArrowRightMonotalic } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { InvestValueItem } from "../InvestValueItem";

describe("InvestValueItem", () => {
  test("Component should render", () => {
    render(<InvestValueItem href="://" dataTestId="invest-value-item" />);
    expect(screen.getByTestId("invest-value-item")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <InvestValueItem
        href="://"
        loading
        dataTestId="invest-value-item-loading"
      />
    );
    expect(screen.getByTestId("invest-value-item-loading")).toBeTruthy();
  });

  test("OnClick statement should be rendered", () => {
    const handleClick = jest.fn();
    render(
      <InvestValueItem
        href="://"
        onClick={handleClick}
        dataTestId="invest-value-item-click"
      />
    );
    fireEvent.click(screen.getByTestId("invest-value-item-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <InvestValueItem
        loading={false}
        label="R$"
        price="5"
        iconName={<ArrowRightMonotalic.Web />}
        href="://"
        onClick={handleClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      label: "R$",
      price: "5",
      iconName: <ArrowRightMonotalic.Web />,
      href: "://",
      onClick: handleClick,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <InvestValueItem
          loading={false}
          label="R$"
          price="5"
          iconName={<ArrowRightMonotalic.Web />}
          href="://"
          onClick={() => alert("Click")}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
