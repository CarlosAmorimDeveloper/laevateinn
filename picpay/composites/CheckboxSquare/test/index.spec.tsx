import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { CheckboxSquare } from "../CheckboxSquare";

describe("CheckboxSquare", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<CheckboxSquare checked={false} onChange={() => {}} />)
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  test("Should render fire event onChange test", () => {
    const handleChange = jest.fn();

    render(
      <CheckboxSquare
        checked={false}
        onChange={handleChange}
        dataTestId="checkbox-square-on-change"
      />
    );
    fireEvent.click(screen.getByTestId("checkbox-square-on-change"));
    expect(handleChange).toHaveBeenCalled();
  });
});
