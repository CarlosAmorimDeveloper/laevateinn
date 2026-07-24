import { HomeBottom } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ButtonBottom } from "../index";

describe("ButtonBottom", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<ButtonBottom label="label" icon={<HomeBottom.Web />} />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Loading statement should be rendered", () => {
    render(
      <ButtonBottom
        label="label"
        icon={<HomeBottom.Web />}
        error="error"
        dataTestId="button-bottom-error"
      />
    );
    expect(screen.getByTestId("button-bottom-error")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <ButtonBottom
        label="label"
        icon={<HomeBottom.Web />}
        loading
        dataTestId="button-bottom-loading"
      />
    );
    expect(screen.getByTestId("button-bottom-loading")).toBeTruthy();
  });

  test("Component should be rendered", () => {
    render(
      <ButtonBottom
        label="label"
        icon={<HomeBottom.Web />}
        dataTestId="button-bottom"
      />
    );
    expect(screen.getByTestId("button-bottom")).toBeTruthy();
  });
});
