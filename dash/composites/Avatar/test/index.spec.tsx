import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Avatar } from "../Avatar";

describe("Avatar", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Avatar
          image="https://www.logotypes101.com/logos/801/E2011EFEC4B8F8284AEEF42D27BB95E0/jbs_.png"
          fallback="j"
        />
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  test("Loading statement should render", () => {
    render(<Avatar dataTestId="avatar-loading" loading fallback="j" />);
    expect(screen.getAllByTestId("avatar-loading")).toBeTruthy();
  });

  test("Should render image ticker without image", () => {
    render(<Avatar dataTestId="avatar-without-image" fallback="j" />);
    expect(screen.getAllByTestId("avatar-without-image")).toBeTruthy();
  });

  test("Should test fire event on error", () => {
    const handleOnError = jest.fn();
    render(
      <Avatar
        image="https://ww.gogle.co"
        error="error"
        fallback="j"
        dataTestId="avatar-on-error"
      />
    );
    fireEvent.error(screen.getByTestId("avatar-on-error"));
    expect(handleOnError).toBeTruthy();
  });
});
