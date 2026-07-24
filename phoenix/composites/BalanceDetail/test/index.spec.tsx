import { CurrencyBr, Info } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { BalanceDetail } from "../BalanceDetail";

describe("BalanceDetail", () => {
  test("Should be rendered without data", () => {
    render(<BalanceDetail dataTestId="balance-detail" />);
    expect(screen.getByTestId("balance-detail")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(<BalanceDetail loading dataTestId="balance-detail-loading" />);
    expect(screen.getByTestId("balance-detail-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(<BalanceDetail error="error" dataTestId="balance-detail-error" />);
    expect(screen.getByTestId("balance-detail-error")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <BalanceDetail
        title="Quarta | 17 agosto"
        titleFontSize={14}
        value="+ 124,37"
        valueFontSize={20}
        currency={<CurrencyBr.Web width={32} height={32} />}
        icon={<Info.Web width={32} height={32} fill="#65747A" />}
        loading={false}
        error=""
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Quarta | 17 agosto",
      titleFontSize: 14,
      value: "+ 124,37",
      valueFontSize: 20,
      currency: <CurrencyBr.Web width={32} height={32} />,
      icon: <Info.Web width={32} height={32} fill="#65747A" />,
      loading: false,
      error: "",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BalanceDetail
          title="Quarta | 17 agosto"
          titleFontSize={14}
          value="+ 124,37"
          valueFontSize={20}
          currency={<CurrencyBr.Web width={32} height={32} />}
          icon={<Info.Web width={32} height={32} fill="#65747A" />}
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
