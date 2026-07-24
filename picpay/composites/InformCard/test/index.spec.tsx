import { ArrowRight, FeedbackInfo } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { InformCard } from "../InformCard";

describe("InformCard", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <InformCard
          title="Atividades"
          iconInfo={<FeedbackInfo.Web fill="#486DE8" width={20} height={20} />}
          activeDescription="Ativos brazucas"
          activePress={() => {}}
          activeValue="12"
          orderDescription="Ordens em aberto"
          orderPress={() => {}}
          orderValue="3"
          saleOffDescription="Lançamento futuros"
          saleOffPress={() => {}}
          saleOffValue="R$ 0,00"
          iconArrow={<ArrowRight.Web fill="#333333" width={14} height={14} />}
          hrefActive="://"
          hrefOrder="://"
          hrefSaleOff="://"
        />
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  test("Should test fire event active pass", () => {
    const handleArrowClick = jest.fn();
    render(
      <InformCard
        orderDescription=""
        activePress={handleArrowClick}
        iconArrow={<ArrowRight.Web fill="#333333" width={14} height={14} />}
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
      />
    );
    fireEvent.click(screen.getByTestId("inform-card-active-press"));
    expect(handleArrowClick).toHaveBeenCalled();
  });

  test("Should test fire event order pass", () => {
    const handleArrowClick = jest.fn();
    render(
      <InformCard
        orderDescription=""
        orderPress={handleArrowClick}
        iconArrow={<ArrowRight.Web fill="#333333" width={14} height={14} />}
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
      />
    );
    fireEvent.click(screen.getByTestId("inform-card-order-press"));
    expect(handleArrowClick).toHaveBeenCalled();
  });

  test("Should test fire event sale off pass", () => {
    const handleArrowClick = jest.fn();
    render(
      <InformCard
        orderDescription=""
        saleOffPress={handleArrowClick}
        iconArrow={<ArrowRight.Web fill="#333333" width={14} height={14} />}
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
      />
    );
    fireEvent.click(screen.getByTestId("inform-card-sale-off-press"));
    expect(handleArrowClick).toHaveBeenCalled();
  });

  test("Should render loading statement", () => {
    render(
      <InformCard
        orderDescription=""
        loading
        dataTestId="inform-card-loading"
      />
    );
    expect(screen.getAllByTestId("inform-card-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <InformCard
        orderDescription=""
        error="error"
        dataTestId="inform-card-error"
      />
    );
    expect(screen.getAllByTestId("inform-card-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(
      <InformCard orderDescription="" dataTestId="inform-card-without-data" />
    );
    expect(screen.getAllByTestId("inform-card-without-data")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const handleActiveArrowClick = jest.fn();
    const handleOrderArrowClick = jest.fn();
    const handleSaleOffArrowClick = jest.fn();
    const tree = renderer.create(
      <InformCard
        title="Atividades"
        iconInfo={<FeedbackInfo.Web fill="#486DE8" width={20} height={20} />}
        activeDescription="Ativos brazucas"
        activePress={handleActiveArrowClick}
        activeValue="12"
        orderDescription="Ordens em aberto"
        orderPress={handleOrderArrowClick}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={handleSaleOffArrowClick}
        saleOffValue="R$ 0,00"
        iconArrow={<ArrowRight.Web fill="#333333" width={14} height={14} />}
        hrefActive="://"
        hrefOrder="://"
        hrefSaleOff="://"
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Atividades",
      iconInfo: <FeedbackInfo.Web fill="#486DE8" width={20} height={20} />,
      activeDescription: "Ativos brazucas",
      activePress: handleActiveArrowClick,
      activeValue: "12",
      orderDescription: "Ordens em aberto",
      orderPress: handleOrderArrowClick,
      orderValue: "3",
      saleOffDescription: "Lançamento futuros",
      saleOffPress: handleSaleOffArrowClick,
      saleOffValue: "R$ 0,00",
      iconArrow: <ArrowRight.Web fill="#333333" width={14} height={14} />,
      hrefActive: "://",
      hrefOrder: "://",
      hrefSaleOff: "://",
      error: "",
      loading: false,
    });
  });
});
