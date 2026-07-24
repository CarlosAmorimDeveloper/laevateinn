import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { ProgressBar } from "../ProgressBar";

describe("ProgressBar", () => {
  test("should render tree of test in component", () => {
    const tree = renderer
      .create(
        <ProgressBar
          hasPercentage={true}
          value={80}
          barColor="#238662"
          hasStep={false}
          finishStep="0"
          currentStep="0"
          theme="light"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(<ProgressBar loading dataTestId="progress-bar-loading" />);
    expect(screen.getAllByTestId("progress-bar-loading")).toBeTruthy();
  });

  test("Should render without-value", () => {
    render(<ProgressBar dataTestId="progress-bar-without-value" />);
    expect(screen.getAllByTestId("progress-bar-without-value")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ProgressBar
        hasPercentage={true}
        value={80}
        barColor="#238662"
        hasStep={false}
        finishStep="0"
        currentStep="0"
        theme="light"
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      hasPercentage: true,
      value: 80,
      barColor: "#238662",
      hasStep: false,
      finishStep: "0",
      currentStep: "0",
      theme: "light",
      loading: false,
    });
  });
});
