import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";

import { DocumentsItem } from "../DocumentsItem";

describe("DocumentsItem", () => {
  test("Component should render", () => {
    render(<DocumentsItem dataTestId="documents-item" />);
    expect(screen.getByTestId("documents-item")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(
      <DocumentsItem
        title="Termos e Condições de Uso"
        hasBottomLine={false}
        hasTopLine={false}
        error=""
        loading={true}
        dataTestId="documents-item-loading"
      />
    );
    expect(screen.getByTestId("documents-item-loading")).toBeTruthy();
  });

  test("Error statement should render", () => {
    render(
      <DocumentsItem
        title="Termos e Condições de Uso"
        hasBottomLine={false}
        hasTopLine={false}
        error="error"
        loading={false}
        dataTestId="documents-item-error"
      />
    );
    expect(screen.getByTestId("documents-item-error")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <DocumentsItem
        title="Termos e Condições de Uso"
        hasBottomLine={false}
        hasTopLine={false}
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Termos e Condições de Uso",
      hasBottomLine: false,
      hasTopLine: false,
      error: "",
      loading: false,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <DocumentsItem
          title="Termos e Condições de Uso"
          hasBottomLine={false}
          hasTopLine={false}
          error=""
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
