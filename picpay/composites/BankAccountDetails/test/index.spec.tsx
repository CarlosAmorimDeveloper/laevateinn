import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { BankAccountDetails } from "../BankAccountDetails";

describe("BankAccountDetails", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(<BankAccountDetails onClickEdit={() => {}} />)
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should test fire event", () => {
    const handleEditClick = jest.fn();
    render(<BankAccountDetails onClickEdit={handleEditClick} />);
    fireEvent.click(screen.getByTestId("bank-account-details-onclick"));
    expect(handleEditClick).toHaveBeenCalled();
  });

  test("Should render loading statement", () => {
    render(
      <BankAccountDetails
        onClickEdit={() => {}}
        loading
        dataTestId="bank-account-details-loading"
      />
    );
    expect(screen.getAllByTestId("bank-account-details-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <BankAccountDetails
        error="error"
        onClickEdit={() => {}}
        dataTestId="bank-account-details-error"
      />
    );
    expect(screen.getAllByTestId("bank-account-details-error")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(
      <BankAccountDetails
        onClickEdit={() => {}}
        dataTestId="bank-account-details-without-data"
      />
    );
    expect(
      screen.getAllByTestId("bank-account-details-without-data")
    ).toBeTruthy();
  });
});
