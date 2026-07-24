import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { FileCheckBlack } from "../../../Icons";
import { ChangeConfirmation } from "../ChangeConfirmation";

describe("ChangeConfirmation", () => {
  test("Component should render", () => {
    render(
      <ChangeConfirmation
        hrefPrimary="://"
        hrefSecondary="://"
        dataTestId="change-confirmation"
      />
    );
    expect(screen.getByTestId("change-confirmation")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <ChangeConfirmation
        hrefPrimary="://"
        hrefSecondary="://"
        loading
        dataTestId="change-confirmation-loading"
      />
    );
    expect(screen.getByTestId("change-confirmation-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <ChangeConfirmation
        hrefPrimary="://"
        hrefSecondary="://"
        error="error"
        dataTestId="change-confirmation-error"
      />
    );
    expect(screen.getByTestId("change-confirmation-error")).toBeTruthy();
  });

  test("OnClickPrimary should be fired", () => {
    const handleClick = jest.fn();

    render(
      <ChangeConfirmation
        onClickPrimary={handleClick}
        hrefPrimary="://"
        hrefSecondary="://"
      />
    );
    fireEvent.click(
      screen.getAllByTestId("change-confirmation-click-primary")[1]
    );
    expect(handleClick).toHaveBeenCalled();
  });

  test("OnClickSecondary should be fired", () => {
    const handleClick = jest.fn();

    render(
      <ChangeConfirmation
        onClickSecondary={handleClick}
        hrefPrimary="://"
        hrefSecondary="://"
      />
    );
    fireEvent.click(
      screen.getAllByTestId("change-confirmation-click-secondary")[1]
    );
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClickPrimary = jest.fn();
    const handleClickSecondary = jest.fn();

    const tree = renderer.create(
      <ChangeConfirmation
        borderRadiusLoading={8}
        description="A short passage of text..."
        error={""}
        heightLoading={229}
        hrefPrimary="://"
        hrefSecondary="://"
        icon={FileCheckBlack}
        labelPrimary="Sim"
        labelSecondary="Não"
        loading={false}
        onClickPrimary={handleClickPrimary}
        onClickSecondary={handleClickSecondary}
        title="Salvar Alterações?"
        widthLoading={251}
      />
    ).root;
    expect(tree.props).toMatchObject({
      borderRadiusLoading: 8,
      description: "A short passage of text...",
      error: "",
      heightLoading: 229,
      hrefPrimary: "://",
      hrefSecondary: "://",
      icon: FileCheckBlack,
      labelPrimary: "Sim",
      labelSecondary: "Não",
      loading: false,
      onClickPrimary: handleClickPrimary,
      onClickSecondary: handleClickSecondary,
      title: "Salvar Alterações?",
      widthLoading: 251,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ChangeConfirmation
          borderRadiusLoading={8}
          description="A short passage of text..."
          error={""}
          heightLoading={229}
          hrefPrimary="://"
          hrefSecondary="://"
          icon={FileCheckBlack}
          labelPrimary="Sim"
          labelSecondary="Não"
          loading={false}
          onClickPrimary={() => {}}
          onClickSecondary={() => {}}
          title="Salvar Alterações?"
          widthLoading={251}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
