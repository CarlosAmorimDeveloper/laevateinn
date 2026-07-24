import { InfoCircle } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Text } from "../../../../src/components/primitives/Text";
import { TooltipRed } from "../TooltipRed";

describe("TooltipRed", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TooltipRed
          content={<Text>O número de identificação está incompleto.</Text>}
          direction="right"
          loading={false}
          children={<InfoCircle.Web width={16} height={16} fill="#ff4429" />}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <TooltipRed
        loading
        dataTestId="tooltip-red-loading"
        content={<Text>O número de identificação está incompleto.</Text>}
        direction="right"
        children={<InfoCircle.Web width={16} height={16} fill="#ff4429" />}
      />
    );
    expect(screen.getAllByTestId("tooltip-red-loading")).toBeTruthy();
  });

  test("Should render without data", () => {
    render(<TooltipRed dataTestId="tooltip-red-without-data" />);
    expect(screen.getAllByTestId("tooltip-red-without-data")).toBeTruthy();
  });

  test("Should render top direction", () => {
    render(
      <TooltipRed direction="top" dataTestId="tooltip-red-top-direction" />
    );
    expect(screen.getAllByTestId("tooltip-red-top-direction")).toBeTruthy();
  });

  test("Should render right direction", () => {
    render(
      <TooltipRed direction="right" dataTestId="tooltip-red-right-direction" />
    );
    expect(screen.getAllByTestId("tooltip-red-right-direction")).toBeTruthy();
  });

  test("Should render bottom direction", () => {
    render(
      <TooltipRed
        direction="bottom"
        dataTestId="tooltip-red-bottom-direction"
      />
    );
    expect(screen.getAllByTestId("tooltip-red-bottom-direction")).toBeTruthy();
  });

  test("Should render left direction", () => {
    render(
      <TooltipRed direction="left" dataTestId="tooltip-red-left-direction" />
    );
    expect(screen.getAllByTestId("tooltip-red-left-direction")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <TooltipRed
        loading={false}
        dataTestId="tooltip-red-loading"
        content={<Text>O número de identificação está incompleto.</Text>}
        direction="right"
        children={<InfoCircle.Web width={16} height={16} fill="#ff4429" />}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      dataTestId: "tooltip-red-loading",
      content: <Text>O número de identificação está incompleto.</Text>,
      direction: "right",
      children: <InfoCircle.Web width={16} height={16} fill="#ff4429" />,
    });
  });
});
