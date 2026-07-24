import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Profitability } from "../Profitability";

describe("Profitability", () => {
  test("Component should render", () => {
    render(
      <Profitability
        loading={false}
        onBlur={false}
        percentage="0.03%"
        period="Hoje"
        sensitiveInfoVisible={false}
        value="70"
        dataTestId="profitability"
      />
    );
    expect(screen.getByTestId("profitability")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(
      <Profitability
        loading={true}
        onBlur={false}
        percentage="0.03%"
        period="Hoje"
        sensitiveInfoVisible={false}
        value="70"
        dataTestId="profitability-loading"
      />
    );
    expect(screen.getByTestId("profitability-loading")).toBeTruthy();
  });

  test("OnBlur statement should render", () => {
    render(
      <Profitability
        loading={false}
        onBlur={true}
        percentage="0.03%"
        period="Hoje"
        sensitiveInfoVisible={false}
        value="70"
        dataTestId="profitability-on-blur"
      />
    );
    expect(screen.getByTestId("profitability-on-blur")).toBeTruthy();
  });

  test("SensitiveInfoVisible statement should render", () => {
    render(
      <Profitability
        loading={false}
        onBlur={false}
        percentage="0.03%"
        period="Hoje"
        sensitiveInfoVisible={true}
        value="70"
        dataTestId="profitability-sensitive-info-visible"
      />
    );
    expect(
      screen.getByTestId("profitability-sensitive-info-visible")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Profitability
          loading={false}
          onBlur={false}
          percentage="0.03%"
          period="Hoje"
          sensitiveInfoVisible={false}
          value="70"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
