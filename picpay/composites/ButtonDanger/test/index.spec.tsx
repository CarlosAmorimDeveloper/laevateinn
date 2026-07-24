import { DangerOutline } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ButtonDanger } from "../ButtonDanger";

describe("ButtonDanger", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ButtonDanger
          iconLeft={<DangerOutline.Web fill="#fff" height={20} width={20} />}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Component with iconLeft should be rendered", () => {
    render(
      <ButtonDanger
        iconLeft={<DangerOutline.Web fill="#fff" height={20} width={20} />}
        dataTestId="button-bottom-left-icon"
      />
    );
    expect(screen.getByTestId("button-bottom-left-icon")).toBeTruthy();
  });

  test("Component with hasIconRight should be rendered", () => {
    render(<ButtonDanger hasIconRight dataTestId="button-bottom-right-icon" />);
    expect(screen.getByTestId("button-bottom-right-icon")).toBeTruthy();
  });

  it("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <ButtonDanger
        hasIconRight
        onClick={handleClick}
        dataTestId="button-bottom-right-click"
      >
        Click on Me
      </ButtonDanger>
    );
    fireEvent.click(screen.getByTestId("button-bottom-right-click"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test("Component with children should be rendered", () => {
    render(
      <ButtonDanger hasIconRight dataTestId="button-bottom-children">
        Button
      </ButtonDanger>
    );
    expect(screen.getByTestId("button-bottom-children")).toBeTruthy();
  });
});
