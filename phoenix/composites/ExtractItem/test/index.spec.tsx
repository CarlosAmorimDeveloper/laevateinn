import { CurrencyDollar } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";

import { ExtractItem } from "../ExtractItem";

describe("ExtractItem", () => {
  test("Component should render without data", () => {
    render(<ExtractItem dataTestId="extract-item" />);
    expect(screen.getByTestId("extract-item")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(
      <ExtractItem
        title="Grana recebida | TED"
        description="Natasha Romanova"
        activityLabel="Banco original"
        date="11 Mar"
        value="R$ 12.000,00"
        loading={true}
        iconLeft={<CurrencyDollar.Web width={26} height={26} fill="#00CC00" />}
        dataTestId="extract-item-loading"
      />
    );
    expect(screen.getByTestId("extract-item-loading")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ExtractItem
        title="Grana recebida | TED"
        description="Natasha Romanova"
        activityLabel="Banco original"
        date="11 Mar"
        value="R$ 12.000,00"
        loading={false}
        iconLeft={<CurrencyDollar.Web width={26} height={26} fill="#00CC00" />}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Grana recebida | TED",
      description: "Natasha Romanova",
      activityLabel: "Banco original",
      date: "11 Mar",
      value: "R$ 12.000,00",
      loading: false,
      iconLeft: <CurrencyDollar.Web width={26} height={26} fill="#00CC00" />,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ExtractItem
          title="Grana recebida | TED"
          description="Natasha Romanova"
          activityLabel="Banco original"
          date="11 Mar"
          value="R$ 12.000,00"
          loading={false}
          iconLeft={
            <CurrencyDollar.Web width={26} height={26} fill="#00CC00" />
          }
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
