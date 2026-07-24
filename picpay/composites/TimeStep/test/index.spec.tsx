import { ArrowRight } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TimeStep } from "../TimeStep";

describe("TimeStep", () => {
  test("Should be rendered without data", () => {
    render(<TimeStep dataTestId="time-step-without-data" />);
    expect(screen.getAllByTestId("time-step-without-data")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TimeStep
          loading={false}
          connector={true}
          icon={<ArrowRight.Web fill="#333333" />}
          status="opened"
          statusLabel="Em aberto"
          label="14h43 - 14/abr/2022"
          onClick={() => alert("Click")}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Click test", () => {
    const handleClick = jest.fn();

    render(
      <TimeStep
        loading={false}
        connector={true}
        icon={<ArrowRight.Web fill="#333333" />}
        status="opened"
        statusLabel="Em aberto"
        label="14h43 - 14/abr/2022"
        onClick={handleClick}
        dataTestId="time-step-click"
      />
    );
    fireEvent.click(screen.getByTestId("time-step-click"));
    expect(handleClick).toHaveBeenCalled();
  });
});
