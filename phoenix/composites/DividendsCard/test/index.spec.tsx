import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { DividendsCard } from "../DividendsCard";

describe("DividendsCard", () => {
  test("Component should render", () => {
    render(
      <DividendsCard
        hrefSeeMore="://"
        hrefInformation="://"
        dataTestId="dividends-card"
      />
    );
    expect(screen.getByTestId("dividends-card")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(
      <DividendsCard
        hrefSeeMore="://"
        hrefInformation="://"
        loading
        dataTestId="dividends-card-loading"
      />
    );
    expect(screen.getByTestId("dividends-card-loading")).toBeTruthy();
  });

  test("Error statement should render", () => {
    render(
      <DividendsCard
        hrefSeeMore="://"
        hrefInformation="://"
        error="error"
        dataTestId="dividends-card-error"
      />
    );
    expect(screen.getByTestId("dividends-card-error")).toBeTruthy();
  });

  test("onClickInformation should be fired", () => {
    const handleClick = jest.fn();
    render(
      <DividendsCard
        hrefSeeMore="://"
        hrefInformation="://"
        onClickInformation={handleClick}
      />
    );
    fireEvent.click(screen.getByTestId("dividends-card-information-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("onClickSeeMore should be fired", () => {
    const handleClick = jest.fn();
    render(
      <DividendsCard
        hrefSeeMore="://"
        hrefInformation="://"
        onClickSeeMore={handleClick}
      />
    );
    fireEvent.click(screen.getByTestId("dividends-card-see-more-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();
    const tree = renderer.create(
      <DividendsCard
        error=""
        iconCurrency="br"
        iconInfo={true}
        label="Até agora você já recebeu:"
        loading={false}
        onClickInformation={handleClick}
        onClickSeeMore={handleClick}
        seeMoreLabel="Ver mais"
        tickerDatePrimary="22/02/22"
        tickerDateSecundary="15/06/22"
        tickerDateTertiary="09/08/22"
        tickerNamePrimary="R$ 36,04"
        tickerNameSecundary="R$ 28,98"
        tickerNameTertiary="R$ 14,53"
        title="Próximos pagamentos"
        titleTicker="Datas previstas"
        value="1.549,16"
        hrefSeeMore="://"
        hrefInformation="://"
      />
    ).root;
    expect(tree.props).toMatchObject({
      error: "",
      iconCurrency: "br",
      iconInfo: true,
      label: "Até agora você já recebeu:",
      loading: false,
      onClickInformation: handleClick,
      onClickSeeMore: handleClick,
      seeMoreLabel: "Ver mais",
      tickerDatePrimary: "22/02/22",
      tickerDateSecundary: "15/06/22",
      tickerDateTertiary: "09/08/22",
      tickerNamePrimary: "R$ 36,04",
      tickerNameSecundary: "R$ 28,98",
      tickerNameTertiary: "R$ 14,53",
      title: "Próximos pagamentos",
      titleTicker: "Datas previstas",
      value: "1.549,16",
      hrefSeeMore: "://",
      hrefInformation: "://",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <DividendsCard
          error=""
          iconCurrency="br"
          iconInfo={true}
          label="Até agora você já recebeu="
          loading={false}
          onClickInformation={() => {}}
          onClickSeeMore={() => {}}
          seeMoreLabel="Ver mais"
          tickerDatePrimary="22/02/22"
          tickerDateSecundary="15/06/22"
          tickerDateTertiary="09/08/22"
          tickerNamePrimary="R$ 36,04"
          tickerNameSecundary="R$ 28,98"
          tickerNameTertiary="R$ 14,53"
          title="Próximos pagamentos"
          titleTicker="Datas previstas"
          value="1.549,16"
          hrefSeeMore="://"
          hrefInformation="://"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
