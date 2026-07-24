import { ArrowRightMonotalic, FlagBr, FlagUs } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { ConversionOfValues } from "../ConversionOfValues";

describe("ConversionOfValues", () => {
  test("Component should render without data", () => {
    render(<ConversionOfValues href="://" dataTestId="conversion-of-values" />);
    expect(screen.getByTestId("conversion-of-values")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <ConversionOfValues
        href="://"
        title="Transferir para a Gringa"
        description="Converta sua grana de real para dólar"
        iconLeft={<FlagBr.Web />}
        iconRight={<FlagUs.Web />}
        iconCenter={
          <ArrowRightMonotalic.Web width={32} height={24} fill="#00CB00" />
        }
        countryLeft="BRL"
        coinLeft="Real"
        countryRight="USD"
        coinRight="Dólar"
        onClick={handleClick}
      />
    ).root;
    expect(tree.props).toMatchObject({
      href: "://",
      title: "Transferir para a Gringa",
      description: "Converta sua grana de real para dólar",
      iconLeft: <FlagBr.Web />,
      iconRight: <FlagUs.Web />,
      iconCenter: (
        <ArrowRightMonotalic.Web width={32} height={24} fill="#00CB00" />
      ),
      countryLeft: "BRL",
      coinLeft: "Real",
      countryRight: "USD",
      coinRight: "Dólar",
      onClick: handleClick,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <ConversionOfValues
          href="://"
          title="Transferir para a Gringa"
          description="Converta sua grana de real para dólar"
          iconLeft={<FlagBr.Web />}
          iconRight={<FlagUs.Web />}
          iconCenter={
            <ArrowRightMonotalic.Web width={32} height={24} fill="#00CB00" />
          }
          countryLeft="BRL"
          coinLeft="Real"
          countryRight="USD"
          coinRight="Dólar"
          onClick={() => alert("Click")}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
