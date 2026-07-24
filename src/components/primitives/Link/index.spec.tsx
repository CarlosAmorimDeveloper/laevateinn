import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Link } from ".";

describe("Link", () => {
  test("Should render tree on snapshot test in component", () => {
    const tree = renderer
      .create(
        <Link href="https://www.google.com/">
          <></>
        </Link>
      )
      .toJSON();

    expect(tree).toMatchSnapshot();
  });

  test("Should test fire event", () => {
    const handleClick = jest.fn();
    render(
      <Link href="https://www.google.com/" onClick={handleClick}>
        Click on Me
      </Link>
    );
    fireEvent.click(screen.getByText("Click on Me"));
    expect(handleClick).toHaveBeenCalled();
  });
});
