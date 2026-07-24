import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { FinancialInformationItemWithOutImage } from "../FinancialInformationItemWithOutImage";

describe("FinancialInformationItemWithOutImage", () => {
  test("Should render loading statement", () => {
    render(
      <FinancialInformationItemWithOutImage
        loading
        dataTestId="financial-information-item-without-image-loading"
      />
    );
    expect(
      screen.getAllByTestId("financial-information-item-without-image-loading")
    ).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <FinancialInformationItemWithOutImage
        error="error"
        dataTestId="financial-information-item-without-image-error"
      />
    );
    expect(
      screen.getAllByTestId("financial-information-item-without-image-error")
    ).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(
      <FinancialInformationItemWithOutImage dataTestId="financial-information-item-without-image-without-data" />
    );
    expect(
      screen.getAllByTestId(
        "financial-information-item-without-image-without-data"
      )
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <FinancialInformationItemWithOutImage
          error=""
          label="fev 2022"
          loading={false}
          title="Faturamento"
          value="R$ 80,4 Mi"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <FinancialInformationItemWithOutImage
        error=""
        label="fev 2022"
        loading={false}
        title="Faturamento"
        value="R$ 80,4 Mi"
      />
    ).root;
    expect(tree.props).toMatchObject({
      error: "",
      label: "fev 2022",
      loading: false,
      title: "Faturamento",
      value: "R$ 80,4 Mi",
    });
  });
});
