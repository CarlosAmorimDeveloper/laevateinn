import { ChevronRight, FlagSquareBr } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ExchangeCard } from "../ExchangeCard";

describe("ExchangeCard", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ExchangeCard
          loading={false}
          error=""
          title="Converter real para dólar"
          titleIcon={<FlagSquareBr.Web height={24} width={24} fill="#136C4C" />}
          rightIcon={<ChevronRight.Web height={16} width={16} fill="#136C4C" />}
          description="Converta seu saldo de real pro dólar pra investir na Bolsa Gringa."
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render error statement", () => {
    render(
      <ExchangeCard
        loading={false}
        error="error"
        title="Converter real para dólar"
        titleIcon={<FlagSquareBr.Web height={24} width={24} fill="#136C4C" />}
        rightIcon={<ChevronRight.Web height={16} width={16} fill="#136C4C" />}
        description="Converta seu saldo de real pro dólar pra investir na Bolsa Gringa."
        dataTestId="exchange-card-error"
      />
    );
    expect(screen.getAllByTestId("exchange-card-error")).toBeTruthy();
  });

  test("Should render loading statement", () => {
    render(
      <ExchangeCard
        loading
        error=""
        title="Converter real para dólar"
        titleIcon={<FlagSquareBr.Web height={24} width={24} fill="#136C4C" />}
        rightIcon={<ChevronRight.Web height={16} width={16} fill="#136C4C" />}
        description="Converta seu saldo de real pro dólar pra investir na Bolsa Gringa."
        dataTestId="exchange-card-loading"
      />
    );
    expect(screen.getAllByTestId("exchange-card-loading")).toBeTruthy();
  });
});
