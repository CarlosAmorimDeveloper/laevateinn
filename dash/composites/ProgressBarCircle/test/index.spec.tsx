import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ProgressBarCircle } from "../ProgressBarCircle";

describe("ProgressBarCircle", () => {
  test("Loading statemente should render", () => {
    render(
      <ProgressBarCircle dataTestId="progress-bar-circle-loading" loading />
    );
    expect(screen.getByTestId("progress-bar-circle-loading")).toBeTruthy();
  });

  test("Error statemente should render", () => {
    render(
      <ProgressBarCircle dataTestId="progress-bar-circle-error" error="error" />
    );
    expect(screen.getByTestId("progress-bar-circle-error")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<ProgressBarCircle percentage="100" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
