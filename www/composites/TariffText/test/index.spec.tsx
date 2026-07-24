import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { TariffText } from "../TariffText";

describe("TariffText", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<TariffText />).toJSON();

    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(<TariffText loading dataTestId="tariff-text-loading" />);
    expect(screen.getAllByTestId("tariff-text-loading")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<TariffText dataTestId="tariff-text-without-data" />);
    expect(screen.getAllByTestId("tariff-text-without-data")).toBeTruthy();
  });
});
