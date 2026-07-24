import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { EmailOutlineBlack } from "../../../Icons";
import { ContactCard } from "../ContactCard";

describe("ContactCard", () => {
  test("Component should render", () => {
    render(<ContactCard dataTestId="contact-card" />);
    expect(screen.getByTestId("contact-card")).toBeTruthy();
  });

  test("Loading statement should render", () => {
    render(<ContactCard loading dataTestId="contact-card-loading" />);
    expect(screen.getByTestId("contact-card-loading")).toBeTruthy();
  });

  test("Error statement should render", () => {
    render(<ContactCard error="error" dataTestId="contact-card-error" />);
    expect(screen.getByTestId("contact-card-error")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <ContactCard
        title="Imprensa"
        label="Cupcake danish tiramisu powder soda ginger cake. Dessert carrot cake tartsweet marzipan."
        iconMail={EmailOutlineBlack}
        titleContact="Contato"
        labelContact="Para solicitações de imprensa, entre em contato com: comunicacao@ligainvest.com.br"
        error=""
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      title: "Imprensa",
      label:
        "Cupcake danish tiramisu powder soda ginger cake. Dessert carrot cake tartsweet marzipan.",
      iconMail: EmailOutlineBlack,
      titleContact: "Contato",
      labelContact:
        "Para solicitações de imprensa, entre em contato com: comunicacao@ligainvest.com.br",
      error: "",
      loading: false,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ContactCard
          title="Imprensa"
          label="Cupcake danish tiramisu powder soda ginger cake. Dessert carrot cake tartsweet marzipan."
          iconMail={EmailOutlineBlack}
          titleContact="Contato"
          labelContact="Para solicitações de imprensa, entre em contato com: comunicacao@ligainvest.com.br"
          error=""
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
