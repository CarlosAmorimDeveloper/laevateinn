import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { FixedIncomeCard } from "../FixedIncomeCard";

describe("FixedIncomeCard", () => {
  test("Loading statement should be rendered", () => {
    render(
      <FixedIncomeCard
        loading={true}
        error={""}
        tag={"Prefixado jun/2032"}
        title={"LCA Banco Original"}
        description={"103,50% do CDI"}
        valueLabel={"Valor mínimo"}
        value={"R$ 4.830,50"}
        onClick={() => {}}
        dataTestId="fixed-income-card-loading"
      />
    );
    expect(screen.getAllByTestId("fixed-income-card-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <FixedIncomeCard
        loading={false}
        error={"error"}
        tag={"Prefixado jun/2032"}
        title={"LCA Banco Original"}
        description={"103,50% do CDI"}
        valueLabel={"Valor mínimo"}
        value={"R$ 4.830,50"}
        onClick={() => {}}
        dataTestId="fixed-income-card-error"
      />
    );
    expect(screen.getAllByTestId("fixed-income-card-error")).toBeTruthy();
  });

  test("Event click should be true", () => {
    const handleClick = jest.fn();
    render(
      <FixedIncomeCard
        loading={false}
        error={""}
        tag={"Prefixado jun/2032"}
        title={"LCA Banco Original"}
        description={"103,50% do CDI"}
        valueLabel={"Valor mínimo"}
        value={"R$ 4.830,50"}
        onClick={handleClick}
        dataTestId="fixed-income-card-click"
      />
    );
    fireEvent.click(screen.getByTestId("fixed-income-card-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <FixedIncomeCard
          loading={false}
          error={""}
          tag={"Prefixado jun/2032"}
          title={"LCA Banco Original"}
          description={"103,50% do CDI"}
          valueLabel={"Valor mínimo"}
          value={"R$ 4.830,50"}
          onClick={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
