import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { SearchBar } from "../SearchBar";

describe("SearchBar", () => {
  test("Component should be rendered", () => {
    render(<SearchBar placeholder="Digite seu nome" dataTestId="search-bar" />);
    expect(screen.getByTestId("search-bar")).toBeTruthy();
  });

  test("Loading Statement should be rendered", () => {
    render(
      <SearchBar
        placeholder="Digite seu nome"
        loading
        dataTestId="search-bar-loading"
      />
    );
    expect(screen.getByTestId("search-bar-loading")).toBeTruthy();
  });

  test("Hide clear button should be rendered", () => {
    render(
      <SearchBar
        placeholder="Digite seu nome"
        hideClearButton
        dataTestId="search-bar-hidden-clear-button"
      />
    );
    expect(screen.getByTestId("search-bar-hidden-clear-button")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <SearchBar placeholder="Digite seu nome" value="value" />
    ).root;
    expect(tree.props).toMatchObject({
      placeholder: "Digite seu nome",
      value: "value",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<SearchBar placeholder="Digite seu nome" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
