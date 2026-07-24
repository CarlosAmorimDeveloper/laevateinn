import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { InputSearch } from "../InputSearch";

describe("InputSearch", () => {
  test("Component should be rendered", () => {
    render(
      <InputSearch placeholder="Digite seu nome" dataTestId="input-search" />
    );
    expect(screen.getByTestId("input-search")).toBeTruthy();
  });

  test("Loading Statement should be rendered", () => {
    render(
      <InputSearch
        placeholder="Digite seu nome"
        loading
        dataTestId="input-search-loading"
      />
    );
    expect(screen.getByTestId("input-search-loading")).toBeTruthy();
  });

  test("Hide clear button should be rendered", () => {
    render(
      <InputSearch
        placeholder="Digite seu nome"
        hideClearButton
        dataTestId="input-search-hidden-clear-button"
      />
    );
    expect(screen.getByTestId("input-search-hidden-clear-button")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <InputSearch placeholder="Digite seu nome" value="value" />
    ).root;
    expect(tree.props).toMatchObject({
      placeholder: "Digite seu nome",
      value: "value",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<InputSearch placeholder="Digite seu nome" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
