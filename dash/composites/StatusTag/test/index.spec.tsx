import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { StatusTag } from "../StatusTag";

describe("StatusTag", () => {
  test("Component should be render", () => {
    render(<StatusTag dataTestId="status-tag" />);
    expect(screen.getByTestId("status-tag")).toBeTruthy();
  });

  test("Active status should be render", () => {
    render(<StatusTag dataTestId="status-tag-active" status="active" />);
    expect(screen.getByTestId("status-tag-active")).toBeTruthy();
  });
  test("Blocked status should be render", () => {
    render(<StatusTag dataTestId="status-tag-blocked" status="blocked" />);
    expect(screen.getByTestId("status-tag-blocked")).toBeTruthy();
  });
  test("Canceled status should be render", () => {
    render(<StatusTag dataTestId="status-tag-canceled" status="canceled" />);
    expect(screen.getByTestId("status-tag-canceled")).toBeTruthy();
  });
  test("Inative status should be render", () => {
    render(<StatusTag dataTestId="status-tag-inative" status="inative" />);
    expect(screen.getByTestId("status-tag-inative")).toBeTruthy();
  });
  test("Opened status should be render", () => {
    render(<StatusTag dataTestId="status-tag-opened" status="opened" />);
    expect(screen.getByTestId("status-tag-opened")).toBeTruthy();
  });
  test("Resolved status should be render", () => {
    render(<StatusTag dataTestId="status-tag-resolved" status="resolved" />);
    expect(screen.getByTestId("status-tag-resolved")).toBeTruthy();
  });
  test("In progress status should be render", () => {
    render(
      <StatusTag dataTestId="status-tag-in-progress" status="in-progress" />
    );
    expect(screen.getByTestId("status-tag-in-progress")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(<StatusTag dataTestId="status-tag-loading" loading />);
    expect(screen.getByTestId("status-tag-loading")).toBeTruthy();
  });

  test("Error statement should render", () => {
    render(<StatusTag dataTestId="status-tag-loading" error="error" />);
    expect(screen.getByTestId("status-tag-loading")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<StatusTag name="name" />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
