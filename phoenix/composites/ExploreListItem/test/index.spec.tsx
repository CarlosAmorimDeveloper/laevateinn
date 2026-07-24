import { BagBr } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";

import { ExploreListItem } from "../ExploreListItem";

describe("ExploreListItem", () => {
  test("Component should render without data", () => {
    render(<ExploreListItem dataTestId="explore-list-item" />);
    expect(screen.getByTestId("explore-list-item")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(
      <ExploreListItem
        loading={true}
        notification="12"
        title="Bolsa"
        description="Brazuca"
        iconName={<BagBr.Web width={45} height={29} fill={"#000"} />}
        onClick={() => alert("Click")}
        dataTestId="explore-list-item-loading"
      />
    );
    expect(screen.getByTestId("explore-list-item-loading")).toBeTruthy();
  });

  test("OnClick must be fired", () => {
    const handleClick = jest.fn();

    render(
      <ExploreListItem
        loading={false}
        notification="12"
        title="Bolsa"
        description="Brazuca"
        iconName={<BagBr.Web width={45} height={29} fill={"#000"} />}
        onClick={handleClick}
        dataTestId="explore-list-item-click"
      />
    );
    fireEvent.click(screen.getByTestId("explore-list-item-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();
    const tree = renderer.create(
      <ExploreListItem
        loading={false}
        notification="12"
        title="Bolsa"
        description="Brazuca"
        iconName={<BagBr.Web width={45} height={29} fill={"#000"} />}
        onClick={handleClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      notification: "12",
      title: "Bolsa",
      description: "Brazuca",
      iconName: <BagBr.Web width={45} height={29} fill={"#000"} />,
      onClick: handleClick,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ExploreListItem
          loading={false}
          notification="12"
          title="Bolsa"
          description="Brazuca"
          iconName={<BagBr.Web width={45} height={29} fill={"#000"} />}
          onClick={() => alert("Click")}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
