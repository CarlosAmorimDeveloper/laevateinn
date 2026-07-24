import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { AboutCompanyDescription } from "../AboutCompanyDescription";

describe("AboutCompanyDescription", () => {
  test("Should render loading statement", () => {
    render(
      <AboutCompanyDescription
        loading
        dataTestId="about-company-description-loading"
      />
    );
    expect(
      screen.getByTestId("about-company-description-loading")
    ).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <AboutCompanyDescription
        error="error"
        dataTestId="about-company-description-error"
      />
    );
    expect(screen.getByTestId("about-company-description-error")).toBeTruthy();
  });

  test("Should be rendered without data", () => {
    render(
      <AboutCompanyDescription dataTestId="about-company-description-without-data" />
    );
    expect(
      screen.getByTestId("about-company-description-without-data")
    ).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <AboutCompanyDescription
          loading={false}
          linesToTruncate={3}
          moreText="Mostrar mais"
          lessText="Mostrar menos"
        >
          O LCA Banco Original é ideal para investidores que querem resultados a
          médio e longo prazo e assim ficarem bem estabilizados financeiramente
          e felizes.
        </AboutCompanyDescription>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
