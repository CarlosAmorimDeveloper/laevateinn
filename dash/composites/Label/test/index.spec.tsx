import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Label } from "../Label";

describe("Label", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <Label
          title="Juliana Almeida Santos"
          description="Não definido"
          fontSizeDescription="1.05rem"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(
      <Label
        loading
        dataTestId="label-loading"
        title="Juliana Almeida Santos"
        description="Não definido"
        fontSizeDescription="1.05rem"
      />
    );
    expect(screen.getAllByTestId("label-loading")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<Label dataTestId="label-without-data" />);
    expect(screen.getAllByTestId("label-without-data")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <Label
        title="Juliana Almeida Santos"
        description="Não definido"
        fontSizeDescription="1.05rem"
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Juliana Almeida Santos",
      description: "Não definido",
      fontSizeDescription: "1.05rem",
      loading: false,
    });
  });
});
