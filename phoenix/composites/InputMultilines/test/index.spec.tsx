import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { InputMultilines } from "../InputMultilines";

describe("InputMultilines", () => {
  test("Component should be rendered", () => {
    render(
      <InputMultilines
        column={50}
        row={10}
        label="Observação"
        widthLoading={365}
        heightLoading={150}
        borderRadiusLoading={10}
        error=""
        loading={false}
        dataTestId="input-multilines"
      />
    );
    expect(screen.getByTestId("input-multilines")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <InputMultilines
        column={50}
        row={10}
        label="Observação"
        widthLoading={365}
        heightLoading={150}
        borderRadiusLoading={10}
        error=""
        loading={true}
        dataTestId="input-multilines-loading"
      />
    );
    expect(screen.getByTestId("input-multilines-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <InputMultilines
        column={50}
        row={10}
        label="Observação"
        widthLoading={365}
        heightLoading={150}
        borderRadiusLoading={10}
        error="error"
        loading={false}
        dataTestId="input-multilines-error"
      />
    );
    expect(screen.getByTestId("input-multilines-error")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <InputMultilines
        column={50}
        row={10}
        label="Observação"
        widthLoading={365}
        heightLoading={150}
        borderRadiusLoading={10}
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      column: 50,
      row: 10,
      label: "Observação",
      widthLoading: 365,
      heightLoading: 150,
      borderRadiusLoading: 10,
      error: "",
      loading: false,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <InputMultilines
          column={50}
          row={10}
          label="Observação"
          widthLoading={365}
          heightLoading={150}
          borderRadiusLoading={10}
          error=""
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
