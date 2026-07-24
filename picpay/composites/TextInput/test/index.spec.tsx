import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { TextInput } from "../TextInput";

jest.mock("rsuite");

describe("TextInput", () => {
  test("Component should be rendered", () => {
    render(<TextInput placeholder="Digite seu nome" dataTestId="text-input" />);
    expect(screen.getAllByTestId("text-input")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <TextInput
        placeholder="Digite seu nome"
        loading
        dataTestId="text-input-loading"
      />
    );
    expect(screen.getAllByTestId("text-input-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <TextInput
        placeholder="Digite seu nome"
        error
        descriptionError="error"
        dataTestId="text-input-error"
      />
    );
    expect(screen.getAllByTestId("text-input-error")).toBeTruthy();
  });

  test("Maskprops should be rendered", () => {
    render(
      <TextInput
        placeholder="Digite seu nome"
        inputMaskProps={{ placeholder: "Digite seu nome", value: "Originaldo" }}
        value="Originaldo"
        dataTestId="text-input-mask-props"
      />
    );
    expect(screen.getAllByTestId("text-input-mask-props")).toBeTruthy();
  });

  test("OnClickIcon should be rendered", () => {
    const handleClick = jest.fn();
    render(
      <TextInput placeholder="Digite seu nome" onClickIcon={handleClick} />
    );
    fireEvent.click(screen.getByTestId("text-input-click-icon"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("SubLabel should be rendered", () => {
    render(
      <TextInput
        placeholder="Digite seu nome"
        subLabel="sublabel"
        dataTestId="text-input-sublabel"
      />
    );
    expect(screen.getAllByTestId("text-input-sublabel")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <TextInput placeholder="Digite seu nome" value="value" />
    ).root;
    expect(tree.props).toMatchObject({
      placeholder: "Digite seu nome",
      value: "value",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<TextInput placeholder="Digite seu nome" />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
