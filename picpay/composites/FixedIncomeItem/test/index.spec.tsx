import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { FixedIncomeItem } from "../FixedIncomeItem";

describe("FixedIncomeItem", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <FixedIncomeItem
          tabButtons={["Prefixado jun/2032", "FGC", "Fitch - AAA"]}
          title="CDB Banco Original"
          description="Pagamento semestral"
          minimumValueTitle="Valor mínimo"
          minimumValue="R$ 2.655,31"
          profitabilityTitle="Rentabilidade ao ano"
          profitabilityPercentage="IPCA + 50,95%"
          onClickCard={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Event click should be true", () => {
    const handleClick = jest.fn();
    render(
      <FixedIncomeItem
        tabButtons={["Prefixado jun/2032", "FGC", "Fitch - AAA"]}
        title="CDB Banco Original"
        description="Pagamento semestral"
        minimumValueTitle="Valor mínimo"
        minimumValue="R$ 2.655,31"
        profitabilityTitle="Rentabilidade ao ano"
        profitabilityPercentage="IPCA + 50,95%"
        onClickCard={handleClick}
        dataTestId="fixed-income-item-click"
      />
    );
    fireEvent.click(screen.getByTestId("fixed-income-item-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Should render loading statement", () => {
    render(<FixedIncomeItem loading dataTestId="fixed-income-item-loading" />);
    expect(screen.getAllByTestId("fixed-income-item-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <FixedIncomeItem error="error" dataTestId="fixed-income-item-error" />
    );
    expect(screen.getAllByTestId("fixed-income-item-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<FixedIncomeItem dataTestId="fixed-income-item-without-data" />);
    expect(
      screen.getAllByTestId("fixed-income-item-without-data")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <FixedIncomeItem
        tabButtons={["Prefixado jun/2032", "FGC", "Fitch - AAA"]}
        title="CDB Banco Original"
        description="Pagamento semestral"
        minimumValueTitle="Valor mínimo"
        minimumValue="R$ 2.655,31"
        profitabilityTitle="Rentabilidade ao ano"
        profitabilityPercentage="IPCA + 50,95%"
      />
    ).root;
    expect(tree.props).toMatchObject({
      tabButtons: ["Prefixado jun/2032", "FGC", "Fitch - AAA"],
      title: "CDB Banco Original",
      description: "Pagamento semestral",
      minimumValueTitle: "Valor mínimo",
      minimumValue: "R$ 2.655,31",
      profitabilityTitle: "Rentabilidade ao ano",
      profitabilityPercentage: "IPCA + 50,95%",
    });
  });
});
