import { Wallet } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { Box } from "../../../../src/components/primitives/Box";
import { TextBalance } from "../../TextBalance/TextBalance";
import { TextProfitability } from "../../TextProfitability/TextProfitability";
import { Balance } from "../Balance";

describe("Balance", () => {
  test("SensitiveInfo should be rendered", () => {
    render(
      <Balance
        title={"Meu patrimônio"}
        type={"profitability"}
        icon={<Wallet.Web height={20} width={20} fill="#238662" />}
        sensitiveInfo={true}
        region="br"
        ContentSubscription={() => (
          <Box style={{ display: "flex" }}>
            <TextBalance
              loading={false}
              title={"Patrimônio total"}
              value={"22.332,79"}
            />
            <TextProfitability
              loading={false}
              currency={"R$"}
              title={"Patrimônio total"}
              value={"22.332,79"}
            />
          </Box>
        )}
        dataTestId="balance"
      />
    );
    expect(screen.getAllByTestId("balance")).toBeTruthy();
  });

  test("Event click should be true", () => {
    const handleClick = jest.fn();
    render(
      <Balance
        title={"Meu patrimônio"}
        type={"profitability"}
        icon={<Wallet.Web height={20} width={20} fill="#238662" />}
        sensitiveInfo={true}
        region="br"
        onClickInfo={handleClick}
        ContentSubscription={() => (
          <Box style={{ display: "flex" }}>
            <TextBalance
              loading={false}
              title={"Patrimônio total"}
              value={"22.332,79"}
            />
            <TextProfitability
              loading={false}
              currency={"R$"}
              title={"Patrimônio total"}
              value={"22.332,79"}
            />
          </Box>
        )}
      />
    );
    fireEvent.click(screen.getByTestId("balance-feedback-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Type balance should be rendered", () => {
    render(
      <Balance
        title={"Meu patrimônio"}
        type={"balance"}
        icon={<Wallet.Web height={20} width={20} fill="#238662" />}
        sensitiveInfo={true}
        region="br"
        ContentSubscription={() => (
          <Box style={{ display: "flex" }}>
            <TextBalance
              loading={false}
              title={"Patrimônio total"}
              value={"22.332,79"}
            />
            <TextProfitability
              loading={false}
              currency={"R$"}
              title={"Patrimônio total"}
              value={"22.332,79"}
            />
          </Box>
        )}
        dataTestId="balance"
      />
    );
    expect(screen.getAllByTestId("balance")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Balance
          title={"Meu patrimônio"}
          type={"profitability"}
          icon={<Wallet.Web height={20} width={20} fill="#238662" />}
          sensitiveInfo={false}
          region="br"
          ContentSubscription={() => (
            <Box style={{ display: "flex" }}>
              <TextBalance
                loading={false}
                title={"Patrimônio total"}
                value={"22.332,79"}
              />
              <TextProfitability
                loading={false}
                currency={"R$"}
                title={"Patrimônio total"}
                value={"22.332,79"}
              />
            </Box>
          )}
          dataTestId="active-filtered-item-loading"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
