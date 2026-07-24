import { fireEvent, render, screen } from "@testing-library/react";
import { Minus, Plus } from "@laevateinn/temple/picpay";
import React from "react";
import renderer from "react-test-renderer";
import { TextInputCentered } from "../TextInputCentered";

jest.mock("rsuite");

describe("TextInputCentered", () => {
  test("Loading statement should be rendered", () => {
    render(<TextInputCentered loading dataTestId="text-input-loading" />);
    expect(screen.getAllByTestId("text-input-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(
      <TextInputCentered
        value="R$ 50,00"
        leftIcon={<Minus.Web fill="#333333" height={29} width={12} />}
        onClickLeftIcon={() => {}}
        rightIcon={<Plus.Web fill="#238662" height={29} width={17} />}
        onClickRightIcon={() => {}}
        error
        descriptionError="error"
        dataTestId="text-input-error"
      />
    );
    expect(screen.getAllByTestId("text-input-error")).toBeTruthy();
  });

  test("OnClickRight should be rendered", () => {
    const handleClickRightIcon = jest.fn();
    render(
      <TextInputCentered
        value="R$ 50,00"
        rightIcon={<Plus.Web fill="#238662" height={29} width={17} />}
        onClickRightIcon={handleClickRightIcon}
      />
    );
    fireEvent.click(screen.getByTestId("text-input-click-right-icon"));
    expect(handleClickRightIcon).toHaveBeenCalled();
  });

  test("OnClickLeft should be rendered", () => {
    const handleClickLeftIcon = jest.fn();
    render(
      <TextInputCentered
        value="R$ 50,00"
        leftIcon={<Plus.Web fill="#238662" height={29} width={17} />}
        onClickLeftIcon={handleClickLeftIcon}
      />
    );
    fireEvent.click(screen.getByTestId("text-input-click-left-icon"));
    expect(handleClickLeftIcon).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClickLeftIcon = jest.fn();
    const handleClickRightIcon = jest.fn();
    const tree = renderer.create(
      <TextInputCentered
        loading={false}
        error={false}
        value="R$ 50,00"
        descriptionError="Opa! Digite um valor maior ou igual à R$ 10,00"
        leftIcon={<Minus.Web fill="#333333" height={29} width={12} />}
        onClickLeftIcon={handleClickLeftIcon}
        rightIcon={<Plus.Web fill="#238662" height={29} width={17} />}
        onClickRightIcon={handleClickRightIcon}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      error: false,
      value: "R$ 50,00",
      descriptionError: "Opa! Digite um valor maior ou igual à R$ 10,00",
      leftIcon: <Minus.Web fill="#333333" height={29} width={12} />,
      onClickLeftIcon: handleClickLeftIcon,
      rightIcon: <Plus.Web fill="#238662" height={29} width={17} />,
      onClickRightIcon: handleClickRightIcon,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TextInputCentered
          loading={false}
          error={false}
          value="R$ 50,00"
          descriptionError="Opa! Digite um valor maior ou igual à R$ 10,00"
          leftIcon={<Minus.Web fill="#333333" height={29} width={12} />}
          onClickLeftIcon={() => {}}
          rightIcon={<Plus.Web fill="#238662" height={29} width={17} />}
          onClickRightIcon={() => {}}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
