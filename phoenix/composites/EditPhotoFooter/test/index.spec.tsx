import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";

import { EditPhotoFooter } from "../EditPhotoFooter";

describe("EditPhotoFooter", () => {
  test("Component should render", () => {
    render(
      <EditPhotoFooter
        onClickSave="://"
        onClickUpdate="://"
        dataTestId="edit-photo-footer"
      />
    );
    expect(screen.getByTestId("edit-photo-footer")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(
      <EditPhotoFooter
        title="Fotografia"
        description="12/09/2022 - 13h32"
        buttonLabelUpdate="Trocar foto"
        buttonLabelSave="Salvar"
        onClickSave="://"
        onClickUpdate="://"
        error=""
        loading={true}
        dataTestId="edit-photo-footer-loading"
      />
    );
    expect(screen.getByTestId("edit-photo-footer-loading")).toBeTruthy();
  });

  test("Error statement should render", () => {
    render(
      <EditPhotoFooter
        title="Fotografia"
        description="12/09/2022 - 13h32"
        buttonLabelUpdate="Trocar foto"
        buttonLabelSave="Salvar"
        onClickSave="://"
        onClickUpdate="://"
        error="error"
        loading={false}
        dataTestId="edit-photo-footer-error"
      />
    );
    expect(screen.getByTestId("edit-photo-footer-error")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <EditPhotoFooter
        title="Fotografia"
        description="12/09/2022 - 13h32"
        buttonLabelUpdate="Trocar foto"
        buttonLabelSave="Salvar"
        onClickSave="://"
        onClickUpdate="://"
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Fotografia",
      description: "12/09/2022 - 13h32",
      buttonLabelUpdate: "Trocar foto",
      buttonLabelSave: "Salvar",
      onClickSave: "://",
      onClickUpdate: "://",
      error: "",
      loading: false,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <EditPhotoFooter
          title="Fotografia"
          description="12/09/2022 - 13h32"
          buttonLabelUpdate="Trocar foto"
          buttonLabelSave="Salvar"
          onClickSave="://"
          onClickUpdate="://"
          error=""
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
