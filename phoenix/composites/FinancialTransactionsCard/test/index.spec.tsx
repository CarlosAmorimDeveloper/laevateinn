import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { FloatingActionButton } from "../../../Icons";

import { FinancialTransactionsCard } from "../FinancialTransactionsCard";

describe("FinancialTransactionsCard", () => {
  test("Component should render", () => {
    render(
      <FinancialTransactionsCard
        href="://"
        dataTestId="financial-transactions-card"
      />
    );
    expect(screen.getByTestId("financial-transactions-card")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(
      <FinancialTransactionsCard
        number="15"
        title="Ativo BR"
        iconButton={FloatingActionButton}
        onClickButton={() => alert("Click botão")}
        href="://"
        error=""
        loading={true}
        dataTestId="financial-transactions-card-loading"
      />
    );
    expect(
      screen.getByTestId("financial-transactions-card-loading")
    ).toBeTruthy();
  });

  test("Error statement should render", () => {
    render(
      <FinancialTransactionsCard
        number="15"
        title="Ativo BR"
        iconButton={FloatingActionButton}
        onClickButton={() => alert("Click botão")}
        href="://"
        error="error"
        loading={false}
        dataTestId="financial-transactions-card-error"
      />
    );
    expect(
      screen.getByTestId("financial-transactions-card-error")
    ).toBeTruthy();
  });

  test("OnClick should be fired", () => {
    const handleClick = jest.fn();

    render(
      <FinancialTransactionsCard
        number="15"
        title="Ativo BR"
        iconButton={FloatingActionButton}
        onClickButton={handleClick}
        href="://"
        error=""
        loading={false}
      />
    );
    fireEvent.click(screen.getByTestId("financial-transactions-card-click"));
    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <FinancialTransactionsCard
        number="15"
        title="Ativo BR"
        iconButton={FloatingActionButton}
        onClickButton={handleClick}
        href="://"
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      number: "15",
      title: "Ativo BR",
      iconButton: FloatingActionButton,
      onClickButton: handleClick,
      href: "://",
      error: "",
      loading: false,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <FinancialTransactionsCard
          number="15"
          title="Ativo BR"
          iconButton={FloatingActionButton}
          onClickButton={() => alert("Click botão")}
          href="://"
          error=""
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
