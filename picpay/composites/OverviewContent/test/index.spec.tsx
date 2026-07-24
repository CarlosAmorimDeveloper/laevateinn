import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { OverviewContent } from "../OverviewContent";

describe("OverviewContent", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <OverviewContent
          title="Total carteira Brazuca "
          percentage={30}
          amount="R$ 15.084,74"
          investedAmountLabel="Valor investido"
          investedAmount="R$ 10.000,74"
          balanceLabel="Saldo em conta"
          balance="R$ 5.084,00"
          originValue="U$ 1.00"
          convertedValue="R$ 5,0991"
          onClickSensitiveInfo={() => {}}
          sensitiveInfo={false}
          providerLabel="Plataforma"
          region="br"
          textColor="white"
          loading={true}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <OverviewContent
        loading
        region="br"
        dataTestId="overview-content-loading"
      />
    );
    expect(screen.getAllByTestId("overview-content-loading")).toBeTruthy();
  });

  test("Should render sensitiveInfo statement", () => {
    render(
      <OverviewContent
        sensitiveInfo
        region="br"
        dataTestId="overview-content-sensitive-info"
      />
    );
    expect(
      screen.getAllByTestId("overview-content-sensitive-info")
    ).toBeTruthy();
  });

  test("Should test fire event click sensitive info", () => {
    const handleClickSensitiveInfo = jest.fn();
    render(
      <OverviewContent
        onClickSensitiveInfo={handleClickSensitiveInfo}
        region="br"
      />
    );
    fireEvent.click(
      screen.getByTestId("overview-content-sensitive-info-click")
    );
    expect(handleClickSensitiveInfo).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClickSensitiveInfo = jest.fn();
    const tree = renderer.create(
      <OverviewContent
        title="Total carteira Brazuca "
        percentage={30}
        amount="R$ 15.084,74"
        investedAmountLabel="Valor investido"
        investedAmount="R$ 10.000,74"
        balanceLabel="Saldo em conta"
        balance="R$ 5.084,00"
        originValue="U$ 1.00"
        convertedValue="R$ 5,0991"
        onClickSensitiveInfo={handleClickSensitiveInfo}
        sensitiveInfo={false}
        providerLabel="Plataforma"
        region="br"
        textColor="white"
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Total carteira Brazuca ",
      percentage: 30,
      amount: "R$ 15.084,74",
      investedAmountLabel: "Valor investido",
      investedAmount: "R$ 10.000,74",
      balanceLabel: "Saldo em conta",
      balance: "R$ 5.084,00",
      originValue: "U$ 1.00",
      convertedValue: "R$ 5,0991",
      onClickSensitiveInfo: handleClickSensitiveInfo,
      sensitiveInfo: false,
      providerLabel: "Plataforma",
      region: "br",
      textColor: "white",
      loading: false,
    });
  });
});
