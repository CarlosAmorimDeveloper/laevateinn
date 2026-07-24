import { CurrencyBr, Info } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { BalanceWithdrawItem } from "../../BalanceWithdrawItem";

describe("BalanceWithdrawItem", () => {
  test("Should be rendered without data", () => {
    render(<BalanceWithdrawItem dataTestId="balance-withdraw-item" />);
    expect(screen.getByTestId("balance-withdraw-item")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <BalanceWithdrawItem loading dataTestId="balance-withdraw-item-loading" />
    );
    expect(screen.getByTestId("balance-withdraw-item-loading")).toBeTruthy();
  });

  test("Statement is not visible should be rendered", () => {
    render(
      <BalanceWithdrawItem
        isVisible={false}
        dataTestId="balance-withdraw-item-not-visible"
      />
    );
    expect(
      screen.getByTestId("balance-withdraw-item-not-visible")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <BalanceWithdrawItem
        title="Total investido"
        titleFontSize={12}
        value="12.054,80"
        valueFontSize={28}
        currency={<CurrencyBr.Web width={32} height={32} />}
        icon={<Info.Web width={32} height={32} fill="#65747A" />}
        isVisible={true}
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Total investido",
      titleFontSize: 12,
      value: "12.054,80",
      valueFontSize: 28,
      currency: <CurrencyBr.Web width={32} height={32} />,
      icon: <Info.Web width={32} height={32} fill="#65747A" />,
      isVisible: true,
      loading: false,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BalanceWithdrawItem
          title="Total investido"
          titleFontSize={12}
          value="12.054,80"
          valueFontSize={28}
          currency={<CurrencyBr.Web width={32} height={32} />}
          icon={<Info.Web width={32} height={32} fill="#65747A" />}
          isVisible={true}
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
