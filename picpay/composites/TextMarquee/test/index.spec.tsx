import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TextMarquee } from "../TextMarquee";

describe("TextMarquee", () => {
  test("Should be rendered without data", () => {
    render(<TextMarquee dataTestId="text-marquee-without-data" />);
    expect(screen.getAllByTestId("text-marquee-without-data")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<TextMarquee>TextMarquee</TextMarquee>)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
