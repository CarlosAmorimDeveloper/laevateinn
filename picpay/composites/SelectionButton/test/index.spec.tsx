import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { SelectionButton } from "../SelectionButton";

describe("SelectionButton", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <SelectionButton
          title="Pessoa solteira"
          valueCheck={false}
          onChangeCheck={() => {}}
        />
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <SelectionButton
        valueCheck={false}
        onChangeCheck={() => {}}
        loading
        dataTestId="selection-button-loading"
      />
    );
    expect(screen.getByTestId("selection-button-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <SelectionButton
        valueCheck={false}
        onChangeCheck={() => {}}
        error="error"
        dataTestId="selection-button-error"
      />
    );
    expect(screen.getByTestId("selection-button-error")).toBeTruthy();
  });

  test("Should test fire event change check", () => {
    const handleChangeCheck = jest.fn();

    render(
      <SelectionButton
        valueCheck={true}
        onChangeCheck={handleChangeCheck}
        onClick={() => handleChangeCheck(true)}
        dataTestId="selection-button-change-check"
      />
    );
    fireEvent.click(screen.getByTestId("selection-button-change-check"));
    expect(handleChangeCheck).toHaveBeenCalled();
  });
});
