import { UserCircle } from "@laevateinn/temple/picpay";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { AboutCompanyItem } from "../AboutCompanyItem";

describe("AboutCompanyItem", () => {
  test("Should render loading statement", () => {
    render(
      <AboutCompanyItem loading dataTestId="about-company-item-loading" />
    );
    expect(screen.getAllByTestId("about-company-item-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <AboutCompanyItem error="error" dataTestId="about-company-item-error" />
    );
    expect(screen.getAllByTestId("about-company-item-error")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(<AboutCompanyItem dataTestId="about-company-item-without-data" />);
    expect(
      screen.getAllByTestId("about-company-item-without-data")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <AboutCompanyItem
          description="(28 de junho de 2022)"
          error=""
          iconAbout={<UserCircle.Web height={23} width={23} fill="#717171" />}
          label="Caio Mário Paes de Andrade"
          loading={false}
          title="CEO"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <AboutCompanyItem
        description="(28 de junho de 2022)"
        error=""
        iconAbout={<UserCircle.Web height={23} width={23} fill="#717171" />}
        label="Caio Mário Paes de Andrade"
        loading={false}
        title="CEO"
      />
    ).root;
    expect(tree.props).toMatchObject({
      description: "(28 de junho de 2022)",
      error: "",
      iconAbout: <UserCircle.Web height={23} width={23} fill="#717171" />,
      label: "Caio Mário Paes de Andrade",
      loading: false,
      title: "CEO",
    });
  });
});
