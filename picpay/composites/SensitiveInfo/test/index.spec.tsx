import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { SensitiveInfo } from "../SensitiveInfo";

describe("SensitiveInfo", () => {
  test("Should be rendered without data", () => {
    render(<SensitiveInfo dataTestId="sensitive-info" />);
    expect(screen.getByTestId("sensitive-info")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<SensitiveInfo />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
