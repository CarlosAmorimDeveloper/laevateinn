import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Dropdown } from "../Dropdown";
import { StatusData } from "../mock";

describe("Dropdown", () => {
  test("Component should render", () => {
    const handleClick = jest.fn();
    render(
      <Dropdown
        dataTestId="dropdown"
        filled
        options={StatusData}
        placeholder="selecione"
        label="Status"
        onSelect={handleClick}
      />
    );
    expect(screen.getByTestId("dropdown")).toBeTruthy();
  });
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer.create(<Dropdown />).toJSON();
    expect(tree).toMatchSnapshot();
  });
});
