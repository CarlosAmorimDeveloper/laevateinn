import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { TabsTedDepositItem } from "../TabsTedDepositItem";

describe("TabsTedDepositItem", () => {
  test("Component should render", () => {
    render(<TabsTedDepositItem dataTestId="search-client-item" />);
    expect(screen.getByTestId("search-client-item")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(
      <TabsTedDepositItem loading dataTestId="search-client-item-loading" />
    );
    expect(screen.getByTestId("search-client-item-loading")).toBeTruthy();
  });

  test("Error statement should render", () => {
    render(
      <TabsTedDepositItem error="error" dataTestId="search-client-item-error" />
    );
    expect(screen.getByTestId("search-client-item-error")).toBeTruthy();
  });

  test("BankClick statement should be fired", () => {
    const handleClick = jest.fn();

    render(<TabsTedDepositItem bankClick={handleClick} />);
    fireEvent.click(screen.getByTestId("search-client-item-bank-click"));
    expect(handleClick).toBeTruthy();
  });

  test("ClientNumberClick statement should be fired", () => {
    const handleClick = jest.fn();

    render(<TabsTedDepositItem clientNumberClick={handleClick} />);
    fireEvent.click(
      screen.getByTestId("search-client-item-client-number-click")
    );
    expect(handleClick).toBeTruthy();
  });

  test("AgencyClick statement should be fired", () => {
    const handleClick = jest.fn();

    render(<TabsTedDepositItem agencyClick={handleClick} />);
    fireEvent.click(screen.getByTestId("search-client-item-agency-click"));
    expect(handleClick).toBeTruthy();
  });

  test("AccountClick statement should be fired", () => {
    const handleClick = jest.fn();

    render(<TabsTedDepositItem accountClick={handleClick} />);
    fireEvent.click(screen.getByTestId("search-client-item-account-click"));
    expect(handleClick).toBeTruthy();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <TabsTedDepositItem
        loading={false}
        error=""
        labelBank="Banco"
        bank="368 - Liga invest"
        labelClientNumber="Número de cliente"
        clientNumber="25316879"
        labelAgency="Agência"
        agency="00001"
        labelAccount="Conta corrente"
        account="1234567-8"
        bankClick={handleClick}
        clientNumberClick={handleClick}
        agencyClick={handleClick}
        accountClick={handleClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      error: "",
      labelBank: "Banco",
      bank: "368 - Liga invest",
      labelClientNumber: "Número de cliente",
      clientNumber: "25316879",
      labelAgency: "Agência",
      agency: "00001",
      labelAccount: "Conta corrente",
      account: "1234567-8",
      bankClick: handleClick,
      clientNumberClick: handleClick,
      agencyClick: handleClick,
      accountClick: handleClick,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TabsTedDepositItem
          loading={false}
          error=""
          labelBank="Banco"
          bank="368 - Liga invest"
          labelClientNumber="Número de cliente"
          clientNumber="25316879"
          labelAgency="Agência"
          agency="00001"
          labelAccount="Conta corrente"
          account="1234567-8"
          bankClick={() => alert("Click Banco")}
          clientNumberClick={() => alert("Click Cliente")}
          agencyClick={() => alert("Click Agência")}
          accountClick={() => alert("Click Conta")}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
