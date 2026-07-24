import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { CheckboxCircle } from "../CheckboxCircle";

describe("CheckboxCircle", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<CheckboxCircle checked={false} onChange={() => {}} />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render fire event onChange test", () => {
    const onChange = jest.fn();

    render(
      <CheckboxCircle
        checked={false}
        onChange={onChange}
        data-testid="checkbox-circle-on-change"
      />
    );
    fireEvent.click(screen.getByTestId("checkbox-circle-on-change"));
    expect(onChange).toHaveBeenCalled();
  });
});
