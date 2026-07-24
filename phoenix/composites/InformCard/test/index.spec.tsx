import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { InformCard } from "../InformCard";

describe("InformCard", () => {
  test("Component should render", () => {
    render(
      <InformCard
        title="Atividades"
        activeDescription="Ativos brazucas"
        activeInfo={() => {}}
        activePress={() => {}}
        activeValue="12"
        error=""
        iconInfo={true}
        loading={false}
        orderDescription="Ordens em aberto"
        orderPress={() => {}}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={() => {}}
        saleOffValue="R$ 0,00"
        titleRight="Ver"
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
        hrefInfo="://"
        dataTestId="inform-card"
      />
    );
    expect(screen.getByTestId("inform-card")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <InformCard
        title="Atividades"
        activeDescription="Ativos brazucas"
        activeInfo={() => {}}
        activePress={() => {}}
        activeValue="12"
        error=""
        iconInfo={true}
        loading={true}
        orderDescription="Ordens em aberto"
        orderPress={() => {}}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={() => {}}
        saleOffValue="R$ 0,00"
        titleRight="Ver"
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
        hrefInfo="://"
        dataTestId="inform-card-loading"
      />
    );
    expect(screen.getByTestId("inform-card-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <InformCard
        title="Atividades"
        activeDescription="Ativos brazucas"
        activeInfo={() => {}}
        activePress={() => {}}
        activeValue="12"
        error="error"
        iconInfo={true}
        loading={false}
        orderDescription="Ordens em aberto"
        orderPress={() => {}}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={() => {}}
        saleOffValue="R$ 0,00"
        titleRight="Ver"
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
        hrefInfo="://"
        dataTestId="inform-card-error"
      />
    );
    expect(screen.getByTestId("inform-card-error")).toBeTruthy();
  });

  test("orderPress should be fired", () => {
    const handleClick = jest.fn();
    render(
      <InformCard
        title="Atividades"
        activeDescription="Ativos brazucas"
        activeInfo={() => {}}
        activePress={() => {}}
        activeValue="12"
        error=""
        iconInfo={true}
        loading={false}
        orderDescription="Ordens em aberto"
        orderPress={handleClick}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={() => {}}
        saleOffValue="R$ 0,00"
        titleRight="Ver"
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
        hrefInfo="://"
      />
    );

    fireEvent.click(screen.getByTestId("inform-card-order-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("activePress should be fired", () => {
    const handleClick = jest.fn();
    render(
      <InformCard
        title="Atividades"
        activeDescription="Ativos brazucas"
        activeInfo={() => {}}
        activePress={handleClick}
        activeValue="12"
        error=""
        iconInfo={true}
        loading={false}
        orderDescription="Ordens em aberto"
        orderPress={() => {}}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={() => {}}
        saleOffValue="R$ 0,00"
        titleRight="Ver"
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
        hrefInfo="://"
      />
    );

    fireEvent.click(screen.getByTestId("inform-card-active-value-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("activeInfo should be fired", () => {
    const handleClick = jest.fn();
    render(
      <InformCard
        title="Atividades"
        activeDescription="Ativos brazucas"
        activeInfo={handleClick}
        activePress={() => {}}
        activeValue="12"
        error=""
        iconInfo={true}
        loading={false}
        orderDescription="Ordens em aberto"
        orderPress={() => {}}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={() => {}}
        saleOffValue="R$ 0,00"
        titleRight="Ver"
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
        hrefInfo="://"
      />
    );

    fireEvent.click(screen.getByTestId("inform-card-active-info-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("saleOffPress should be fired", () => {
    const handleClick = jest.fn();
    render(
      <InformCard
        title="Atividades"
        activeDescription="Ativos brazucas"
        activeInfo={() => {}}
        activePress={() => {}}
        activeValue="12"
        error=""
        iconInfo={true}
        loading={false}
        orderDescription="Ordens em aberto"
        orderPress={() => {}}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={handleClick}
        saleOffValue="R$ 0,00"
        titleRight="Ver"
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
        hrefInfo="://"
      />
    );

    fireEvent.click(screen.getByTestId("inform-card-safe-off-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();
    const tree = renderer.create(
      <InformCard
        title="Atividades"
        activeDescription="Ativos brazucas"
        activeInfo={handleClick}
        activePress={handleClick}
        activeValue="12"
        error=""
        iconInfo={true}
        loading={false}
        orderDescription="Ordens em aberto"
        orderPress={handleClick}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={handleClick}
        saleOffValue="R$ 0,00"
        titleRight="Ver"
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
        hrefInfo="://"
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Atividades",
      activeDescription: "Ativos brazucas",
      activeInfo: handleClick,
      activePress: handleClick,
      activeValue: "12",
      error: "",
      iconInfo: true,
      loading: false,
      orderDescription: "Ordens em aberto",
      orderPress: handleClick,
      orderValue: "3",
      saleOffDescription: "Lançamento futuros",
      saleOffPress: handleClick,
      saleOffValue: "R$ 0,00",
      titleRight: "Ver",
      hrefActive: "://",
      hrefOrder: "://",
      hrefSaleOff: "://",
      hrefInfo: "://",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <InformCard
          title="Atividades"
          activeDescription="Ativos brazucas"
          activeInfo={() => {}}
          activePress={() => {}}
          activeValue="12"
          error=""
          iconInfo={true}
          loading={false}
          orderDescription="Ordens em aberto"
          orderPress={() => {}}
          orderValue="3"
          saleOffDescription="Lançamento futuros"
          saleOffPress={() => {}}
          saleOffValue="R$ 0,00"
          titleRight="Ver"
          hrefActive="://"
          hrefOrder="://"
          hrefSaleOff="://"
          hrefInfo="://"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
