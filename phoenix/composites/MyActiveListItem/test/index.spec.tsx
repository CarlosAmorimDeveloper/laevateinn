import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { MyActiveListItem } from "../MyActiveListItem";

describe("MyActiveListItem", () => {
  test("Component should render", () => {
    render(
      <MyActiveListItem
        ammount="100"
        ammountLabel="Ações"
        averagePrice="R$ 26,00"
        averagePriceLabel="Preço médio"
        company="Gol Linhas Aéreas"
        image=""
        investmentValue="R$2.600,02"
        investmentValueLabel="Valor investido"
        onClickExpandable={() => {}}
        percentual="8,9"
        priceVariation="R$ 0,20"
        profitabilityLabel="Rentabilidade"
        ticker="GOLL3"
        tickerLabel="Preço atual"
        tickerValue="R$ 26,02"
        sensitiveInfo
        href="://"
        dataTestId="my-active-list-item"
      />
    );
    expect(screen.getByTestId("my-active-list-item")).toBeTruthy();
  });

  test("Loading should render", () => {
    render(
      <MyActiveListItem
        ammount="100"
        ammountLabel="Ações"
        averagePrice="R$ 26,00"
        averagePriceLabel="Preço médio"
        company="Gol Linhas Aéreas"
        image=""
        investmentValue="R$2.600,02"
        investmentValueLabel="Valor investido"
        onClickExpandable={() => {}}
        percentual="8,9"
        priceVariation="R$ 0,20"
        profitabilityLabel="Rentabilidade"
        ticker="GOLL3"
        tickerLabel="Preço atual"
        tickerValue="R$ 26,02"
        sensitiveInfo
        href="://"
        loading
        dataTestId="my-active-list-item-loading"
      />
    );
    expect(screen.getAllByTestId("my-active-list-item-loading")).toBeTruthy();
  });

  test("LoadingSubscription should render", () => {
    render(
      <MyActiveListItem
        ammount="100"
        ammountLabel="Ações"
        averagePrice="R$ 26,00"
        averagePriceLabel="Preço médio"
        company="Gol Linhas Aéreas"
        image=""
        investmentValue="R$2.600,02"
        investmentValueLabel="Valor investido"
        onClickExpandable={() => {}}
        percentual="8,9"
        priceVariation="R$ 0,20"
        profitabilityLabel="Rentabilidade"
        ticker="GOLL3"
        tickerLabel="Preço atual"
        tickerValue="R$ 26,02"
        sensitiveInfo
        href="://"
        loadingSubscription
        dataTestId="my-active-list-item-loading-subscription"
      />
    );
    expect(
      screen.getAllByTestId("my-active-list-item-loading-subscription")
    ).toBeTruthy();
  });

  test("OnClick should be fired", () => {
    const handleClick = jest.fn();

    render(
      <MyActiveListItem
        ammount="100"
        ammountLabel="Ações"
        averagePrice="R$ 26,00"
        averagePriceLabel="Preço médio"
        company="Gol Linhas Aéreas"
        image=""
        investmentValue="R$2.600,02"
        investmentValueLabel="Valor investido"
        onClickExpandable={handleClick}
        percentual="8,9"
        priceVariation="R$ 0,20"
        profitabilityLabel="Rentabilidade"
        ticker="GOLL3"
        tickerLabel="Preço atual"
        tickerValue="R$ 26,02"
        sensitiveInfo
        href="://"
      />
    );
    fireEvent.click(screen.getByTestId("my-active-list-item-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <MyActiveListItem
        ammount="100"
        ammountLabel="Ações"
        averagePrice="R$ 26,00"
        averagePriceLabel="Preço médio"
        company="Gol Linhas Aéreas"
        image=""
        investmentValue="R$2.600,02"
        investmentValueLabel="Valor investido"
        onClickExpandable={handleClick}
        percentual="8,9"
        priceVariation="R$ 0,20"
        profitabilityLabel="Rentabilidade"
        ticker="GOLL3"
        tickerLabel="Preço atual"
        tickerValue="R$ 26,02"
        href="://"
        sensitiveInfo={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      ammount: "100",
      ammountLabel: "Ações",
      averagePrice: "R$ 26,00",
      averagePriceLabel: "Preço médio",
      company: "Gol Linhas Aéreas",
      image: "",
      investmentValue: "R$2.600,02",
      investmentValueLabel: "Valor investido",
      onClickExpandable: handleClick,
      percentual: "8,9",
      priceVariation: "R$ 0,20",
      profitabilityLabel: "Rentabilidade",
      ticker: "GOLL3",
      tickerLabel: "Preço atual",
      tickerValue: "R$ 26,02",
      href: "://",
      sensitiveInfo: false,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <MyActiveListItem
          ammount="100"
          ammountLabel="Ações"
          averagePrice="R$ 26,00"
          averagePriceLabel="Preço médio"
          company="Gol Linhas Aéreas"
          image=""
          investmentValue="R$2.600,02"
          investmentValueLabel="Valor investido"
          onClickExpandable={() => {}}
          percentual="8,9"
          priceVariation="R$ 0,20"
          profitabilityLabel="Rentabilidade"
          ticker="GOLL3"
          tickerLabel="Preço atual"
          tickerValue="R$ 26,02"
          href="://"
          sensitiveInfo={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
