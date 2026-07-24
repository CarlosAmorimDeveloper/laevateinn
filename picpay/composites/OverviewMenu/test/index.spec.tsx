import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { OverviewMenu } from "../OverviewMenu";

describe("OverviewMenu", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <OverviewMenu
          title="Total carteira Brazuca "
          percentage={30}
          amount="R$ 15.084,74"
          investedAmountLabel="Valor investido"
          investedAmount="R$ 10.000,74"
          balanceLabel="Saldo em conta"
          balance="R$ 5.084,00"
          onClickSensitiveInfo={() => {}}
          sensitiveInfo={false}
          providerLabel="Plataforma"
          region="br"
          balanceAvailableLabel="Saldo disponível:"
          balanceAvailable="R$ 2.965,00"
          balanceAvailableDate="Hoje"
          nextReleasesLabel="Próximos lançamentos:"
          nextReleases="R$ 85,00"
          nextReleasesDate="Hoje"
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render sensitive info statement", () => {
    render(
      <OverviewMenu
        region="br"
        sensitiveInfo
        dataTestId="overview-menu-sensitive-info"
      />
    );
    expect(screen.getAllByTestId("overview-menu-sensitive-info")).toBeTruthy();
  });

  test("Should render loading statement", () => {
    render(
      <OverviewMenu region="br" loading dataTestId="overview-menu-loading" />
    );
    expect(screen.getAllByTestId("overview-menu-loading")).toBeTruthy();
  });
});
