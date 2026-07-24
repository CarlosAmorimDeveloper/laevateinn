import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { Box } from "../../../../src/components/primitives/Box";
import { Heading } from "../../Heading";
import { BannerProducts } from "../BannerProducts";

describe("BannerProducts", () => {
  test("Component should render", () => {
    render(<BannerProducts dataTestId="banner-products" />);
    expect(screen.getByTestId("banner-products")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(<BannerProducts loading dataTestId="banner-products-loading" />);
    expect(screen.getByTestId("banner-products-loading")).toBeTruthy();
  });

  test("Error statement should be rendered", () => {
    render(<BannerProducts error="error" dataTestId="banner-products-error" />);
    expect(screen.getByTestId("banner-products-error")).toBeTruthy();
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <BannerProducts>
          <Box style={{ alignSelf: "center", paddingRight: 112, zIndex: 99 }}>
            <Heading
              themeMode="dark"
              title="Os melhores produtos.
       Bora investir?"
              description="De ações brazucas aos melhores CDBs, de fundos imobiliários a ações gringas, de ETF e BDR ao Tesouro Direto. Temos tudo para você."
            />
            <Box
              style={{
                justifyContent: "center",
                alignItems: "center",
                display: "flex",
              }}
            ></Box>
          </Box>
        </BannerProducts>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
