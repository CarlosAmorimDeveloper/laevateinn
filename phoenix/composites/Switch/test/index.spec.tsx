import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Switch } from "../Switch";

describe("Switch", () => {
  test("Should render tree of snapshot test in component", () => {
    const onChange = jest.fn();

    const tree = renderer
      .create(
        <Switch
          checked={false}
          onChange={(event) => onChange(event.target.checked)}
        />
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  test("Should render fire event onChange test", () => {
    const onChange = jest.fn();

    render(<Switch checked={true} onChange={onChange} dataTestId="switch" />);
    fireEvent.click(screen.getByTestId("switch"));

    expect(onChange).toHaveBeenCalled();
  });

  test("Should be rendered with error", () => {
    const onChange = jest.fn();
    render(
      <Switch
        checked={false}
        onChange={(event) => onChange(event.target.checked)}
        error="error"
        dataTestId="switch-error"
      />
    );
    expect(screen.getByTestId("switch-error")).toBeTruthy();
  });

  test("Should be rendered with loading", () => {
    const onChange = jest.fn();
    render(
      <Switch
        checked={false}
        onChange={(event) => onChange(event.target.checked)}
        loading
        dataTestId="switch-loading"
      />
    );
    expect(screen.getByTestId("switch-loading")).toBeTruthy();
  });
});
