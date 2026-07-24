import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Stripe } from "../";
import { Text } from "../../../../src/components/primitives/Text";
import "../styles.less";

describe("FixedIncomeItem", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Stripe
          backgroundColor="#9ADBC2"
          children={
            <Text className="ds-strip-description">
              Este ativo está na sua <u>Carteira</u>
            </Text>
          }
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(<Stripe loading dataTestId="stripe-loading" />);
    expect(screen.getAllByTestId("stripe-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(<Stripe error="error" dataTestId="stripe-error" />);
    expect(screen.getAllByTestId("stripe-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<Stripe dataTestId="stripe-without-data" />);
    expect(screen.getAllByTestId("stripe-without-data")).toBeTruthy();
  });
});
