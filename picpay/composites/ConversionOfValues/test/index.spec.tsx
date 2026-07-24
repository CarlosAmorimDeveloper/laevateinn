import { FlagSquareBr } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ConversionOfValues } from "../ConversionOfValues";

describe("ConversionOfValues", () => {
  test("Loading statement should be rendered", () => {
    render(
      <ConversionOfValues
        iconLeft={<FlagSquareBr.Web />}
        countryLeft="BRL"
        coinLeft="Real"
        iconCenter={<FlagSquareBr.Web />}
        iconRight={<FlagSquareBr.Web />}
        countryRight="USD"
        coinRight="Dólar"
        loading
        href="https://www.google.com/"
        dataTestId="conversion-of-values-loading"
      />
    );
    expect(screen.getAllByTestId("conversion-of-values-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <ConversionOfValues
        iconLeft={<FlagSquareBr.Web />}
        countryLeft="BRL"
        coinLeft="Real"
        iconCenter={<FlagSquareBr.Web />}
        iconRight={<FlagSquareBr.Web />}
        countryRight="USD"
        coinRight="Dólar"
        error="error"
        href="https://www.google.com/"
        dataTestId="conversion-of-values-error"
      />
    );
    expect(screen.getAllByTestId("conversion-of-values-error")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ConversionOfValues
          iconLeft={<FlagSquareBr.Web />}
          countryLeft="BRL"
          coinLeft="Real"
          iconCenter={<FlagSquareBr.Web />}
          iconRight={<FlagSquareBr.Web />}
          countryRight="USD"
          href="https://www.google.com/"
          coinRight="Dólar"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
