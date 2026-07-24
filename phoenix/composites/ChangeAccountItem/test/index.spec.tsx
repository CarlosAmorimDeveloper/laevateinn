import { Star } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ChangeAccountItem } from "../ChangeAccountItem";

describe("ChangeAccountItem", () => {
  test("Component should render", () => {
    render(<ChangeAccountItem dataTestId="change-account-item" />);
    expect(screen.getByTestId("change-account-item")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <ChangeAccountItem loading dataTestId="change-account-item-loading" />
    );
    expect(screen.getByTestId("change-account-item-loading")).toBeTruthy();
  });

  test("Selected statement should be truthy", () => {
    render(
      <ChangeAccountItem selected dataTestId="change-account-item-selected" />
    );
    expect(screen.getByTestId("change-account-item-selected")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();
    const tree = renderer.create(
      <ChangeAccountItem
        loading={false}
        selected={false}
        bankName="Banco Original"
        accountLabel="Conta"
        account="12345-6"
        agencyLabel="Agência"
        agency="0001"
        name="Natasha Romanova"
        edit="editar"
        onClickEdit={handleClick}
        icon={<Star.Web height={12} width={12} fill="green" />}
        logo="http://"
        logoFallback="B"
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      selected: false,
      bankName: "Banco Original",
      accountLabel: "Conta",
      account: "12345-6",
      agencyLabel: "Agência",
      agency: "0001",
      name: "Natasha Romanova",
      edit: "editar",
      onClickEdit: handleClick,
      icon: <Star.Web height={12} width={12} fill="green" />,
      logo: "http://",
      logoFallback: "B",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ChangeAccountItem
          loading={false}
          selected={false}
          bankName="Banco Original"
          accountLabel="Conta"
          account="12345-6"
          agencyLabel="Agência"
          agency="0001"
          name="Natasha Romanova"
          edit="editar"
          onClickEdit={() => alert("Edit click")}
          icon={<Star.Web height={12} width={12} fill="green" />}
          logo="http://"
          logoFallback="B"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
