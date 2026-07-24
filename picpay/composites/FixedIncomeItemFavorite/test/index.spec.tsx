import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { FixedIncomeItemFavorite } from "../FixedIncomeItemFavorite";

describe("FixedIncomeItemFavorite", () => {
  test("Loading statement should be rendered", () => {
    render(
      <FixedIncomeItemFavorite
        loading={true}
        isFavorite={false}
        error={""}
        onClick={() => alert("Click on component")}
        onEditClick={() => alert("Click on edit")}
        onHeartClick={() => alert("Click on heart")}
        title={"LCI Banco Original"}
        description={"Pagamento semestral"}
        tagData={["Prefixado jun/2032", "FGC"]}
        dataTestId="fixed-income-favorite-item-loading"
      />
    );
    expect(
      screen.getAllByTestId("fixed-income-favorite-item-loading")
    ).toBeTruthy();
  });

  test("Statement isFavorite should be rendered", () => {
    render(
      <FixedIncomeItemFavorite
        loading={false}
        isFavorite={false}
        error={""}
        onClick={() => alert("Click on component")}
        onEditClick={() => alert("Click on edit")}
        onHeartClick={() => alert("Click on heart")}
        title={"LCI Banco Original"}
        description={"Pagamento semestral"}
        tagData={["Prefixado jun/2032", "FGC"]}
        dataTestId="fixed-income-favorite-item-favorite"
      />
    );
    expect(
      screen.getAllByTestId("fixed-income-favorite-item-favorite")
    ).toBeTruthy();
  });

  test("Statement withoutFavorite should be rendered", () => {
    render(
      <FixedIncomeItemFavorite
        loading={false}
        isFavorite={false}
        error={""}
        onClick={() => alert("Click on component")}
        onEditClick={() => alert("Click on edit")}
        onHeartClick={() => alert("Click on heart")}
        title={"LCI Banco Original"}
        description={"Pagamento semestral"}
        tagData={["Prefixado jun/2032", "FGC"]}
        dataTestId="fixed-income-favorite-item-favorite"
      />
    );
    expect(
      screen.getAllByTestId("fixed-income-favorite-item-favorite")
    ).toBeTruthy();
  });

  test("Event click should be true", () => {
    const handleClick = jest.fn();
    render(
      <FixedIncomeItemFavorite
        loading={false}
        isFavorite={false}
        error={""}
        onEditClick={() => alert("Click on edit")}
        onHeartClick={() => alert("Click on heart")}
        title={"LCI Banco Original"}
        description={"Pagamento semestral"}
        tagData={["Prefixado jun/2032", "FGC"]}
        onClick={handleClick}
        dataTestId="fixed-income-favorite-item-favorite-click"
      />
    );
    fireEvent.click(
      screen.getByTestId("fixed-income-favorite-item-favorite-click")
    );
    expect(handleClick).toHaveBeenCalled();
  });

  test("Event heart click should be true", () => {
    const handleOnHeart = jest.fn();
    render(
      <FixedIncomeItemFavorite
        loading={false}
        error={""}
        onClick={() => alert("Click on component")}
        onEditClick={() => alert("Click on edit")}
        title={"LCI Banco Original"}
        description={"Pagamento semestral"}
        tagData={["Prefixado jun/2032", "FGC"]}
        onHeartClick={handleOnHeart}
        isFavorite
      />
    );
    fireEvent.click(
      screen.getByTestId("fixed-income-item-favorite-heart-click")
    );
    expect(handleOnHeart).toHaveBeenCalled();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <FixedIncomeItemFavorite
          loading={false}
          isFavorite={false}
          error={""}
          onClick={() => alert("Click on component")}
          onEditClick={() => alert("Click on edit")}
          onHeartClick={() => alert("Click on heart")}
          title={"LCI Banco Original"}
          description={"Pagamento semestral"}
          tagData={["Prefixado jun/2032", "FGC"]}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
