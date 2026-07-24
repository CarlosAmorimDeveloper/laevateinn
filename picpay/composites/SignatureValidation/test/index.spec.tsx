import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { SignatureValidation } from "../SignatureValidation";

describe("SignatureValidation", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <SignatureValidation
          title={"No mínimo 8 caracteres"}
          status={"approved"}
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Loading statement should be rendered", () => {
    render(
      <SignatureValidation
        title={"No mínimo 8 caracteres"}
        status={"approved"}
        loading
        dataTestId="signature-validation-loading"
      />
    );
    expect(screen.getAllByTestId("signature-validation-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <SignatureValidation
        title={"No mínimo 8 caracteres"}
        status={"approved"}
        loading={false}
        error="error"
        dataTestId="signature-validation-error"
      />
    );
    expect(screen.getAllByTestId("signature-validation-error")).toBeTruthy();
  });

  test("Rejected statement should be rendered", () => {
    render(
      <SignatureValidation
        title={"No mínimo 8 caracteres"}
        status={"rejected"}
        loading={false}
        dataTestId="signature-validation-rejected"
      />
    );
    expect(screen.getAllByTestId("signature-validation-rejected")).toBeTruthy();
  });

  test("Should cover default values", () => {
    render(
      <SignatureValidation
        title={"No mínimo 8 caracteres"}
        dataTestId="signature-validation-default-values"
      />
    );
    expect(
      screen.getAllByTestId("signature-validation-default-values")
    ).toBeTruthy();
  });

  test("Default statement should be rendered", () => {
    render(
      <SignatureValidation
        title={"No mínimo 8 caracteres"}
        status={"default"}
        loading={false}
        dataTestId="signature-validation-default"
      />
    );
    expect(screen.getAllByTestId("signature-validation-default")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <SignatureValidation
        title={"No mínimo 8 caracteres"}
        status={"approved"}
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "No mínimo 8 caracteres",
      status: "approved",

      loading: false,
    });
  });
});
