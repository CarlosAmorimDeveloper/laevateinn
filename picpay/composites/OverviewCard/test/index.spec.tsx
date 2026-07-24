import { FlagSquareBr } from "@laevateinn/temple/picpay";
import React from "react";
import renderer from "react-test-renderer";
import { OverviewCard } from "../OverviewCard";

describe("OverviewCard", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <OverviewCard
          iconFlag={<FlagSquareBr.Web fill="#F5F5F5" width={22} height={16} />}
          title="Total carteira Brazuca "
          percentage={30}
          amount="R$ 15.084,74"
          investedAmountLabel="Valor investido"
          investedAmount="R$ 10.000,74"
          balanceLabel="Saldo em conta"
          balance="R$ 5.084,00"
          originValue="U$ 1.00"
          convertedValue="R$ 5,0991"
          sensitiveInfo={false}
          region="br"
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
