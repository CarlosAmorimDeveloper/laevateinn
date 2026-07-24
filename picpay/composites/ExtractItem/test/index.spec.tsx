import { Cashback } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ExtractItem } from "../ExtractItem";

describe("ExtractItem", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ExtractItem
          date="18h34"
          icon={<Cashback.Web height={25} width={25} fill="#000" />}
          label="Total"
          region="br"
          title="Câmbio real pra dólar"
          value="+354,98"
          loading={false}
          error=""
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(<ExtractItem loading dataTestId="extract-item-loading" />);
    expect(screen.getAllByTestId("extract-item-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(<ExtractItem error="error" dataTestId="extract-item-error" />);
    expect(screen.getAllByTestId("extract-item-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<ExtractItem dataTestId="extract-item-without-data" />);
    expect(screen.getAllByTestId("extract-item-without-data")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ExtractItem
        date="18h34"
        icon={<Cashback.Web height={25} width={25} fill="#000" />}
        label="Total"
        region="br"
        title="Câmbio real pra dólar"
        value="+354,98"
        loading={false}
        error=""
      />
    ).root;
    expect(tree.props).toMatchObject({
      date: "18h34",
      icon: <Cashback.Web height={25} width={25} fill="#000" />,
      label: "Total",
      region: "br",
      title: "Câmbio real pra dólar",
      value: "+354,98",
      loading: false,
      error: "",
    });
  });
});
