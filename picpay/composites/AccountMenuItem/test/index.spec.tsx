import { CurrencyUnion } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import React from "react";
import renderer from "react-test-renderer";
import { AccountMenuItem } from "../AccountMenuItem";

describe("AccountMenuItem", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <AccountMenuItem
          href={"https://"}
          title="Perfil de investidor"
          description="Arrojado"
          colorDescription="#11C76F"
          iconLeft={<CurrencyUnion.Web height={20} width={20} fill="#238662" />}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should rendered without data", () => {
    render(<AccountMenuItem dataTestId="account-menu-item-without-data" />);
    expect(
      screen.getAllByTestId("account-menu-item-without-data")
    ).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <AccountMenuItem
        href={"https://"}
        title="Perfil de investidor"
        description="Arrojado"
        colorDescription="#11C76F"
        iconLeft={<CurrencyUnion.Web height={20} width={20} fill="#238662" />}
      />
    ).root;
    expect(tree.props).toMatchObject({
      href: "https://",
      title: "Perfil de investidor",
      description: "Arrojado",
      colorDescription: "#11C76F",
      iconLeft: <CurrencyUnion.Web height={20} width={20} fill="#238662" />,
    });
  });
});
