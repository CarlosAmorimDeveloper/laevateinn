import { Copy } from "@laevateinn/temple/picpay";
import { fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { BankData } from "../BankData";

describe("BankData", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BankData
          accountDescription="Número da conta"
          accountIcon={<Copy.Web fill="#3333" width={18} height={20} />}
          accountTitle="000000203-3"
          agencyDescription="Agência"
          agencyIcon={<Copy.Web fill="#3333" width={18} height={20} />}
          agencyTitle="00001"
          bankDescription="Banco"
          bankIcon={<Copy.Web fill="#3333" width={18} height={20} />}
          bankTitle="469 - Liga Invest"
          loading={false}
          onAccountClick={() => alert("Account")}
          onAgencyClick={() => alert("Agency")}
          onBankClick={() => alert("Bank")}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(<BankData loading dataTestId="bank-data-loading" />);
    expect(screen.getByTestId("bank-data-loading")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(<BankData dataTestId="bank-data-without-data" />);
    expect(screen.getByTestId("bank-data-without-data")).toBeTruthy();
  });

  test("Should test fire event account click", () => {
    const handleAccountClick = jest.fn();
    render(<BankData onAccountClick={handleAccountClick} />);
    fireEvent.click(screen.getByTestId("bank-data-on-account-click"));
    expect(handleAccountClick).toHaveBeenCalled();
  });

  test("Should test fire event agency click", () => {
    const handleAgencyClick = jest.fn();
    render(<BankData onAgencyClick={handleAgencyClick} />);
    fireEvent.click(screen.getByTestId("bank-data-on-agency-click"));
    expect(handleAgencyClick).toHaveBeenCalled();
  });

  test("Should test fire event bank click", () => {
    const handleBankClick = jest.fn();
    render(<BankData onBankClick={handleBankClick} />);
    fireEvent.click(screen.getByTestId("bank-data-on-bank-click"));
    expect(handleBankClick).toHaveBeenCalled();
  });
});
