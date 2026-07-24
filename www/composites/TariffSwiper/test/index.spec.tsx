import { Exchange } from "@laevateinn/temple/liga";
import { render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { TariffSwiper } from "../TariffSwiper";

describe("TariffSwiper", () => {
  test("Component should render", () => {
    render(
      <TariffSwiper
        loading={false}
        title="Tarifa de corretagem"
        value="0,00"
        icon={<Exchange.Web fill="#000" height={32} width={32} />}
        isSmaller={true}
        region="us"
        dataTestId="tariff-swiper"
      />
    );
    expect(screen.getByTestId("tariff-swiper")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(<TariffSwiper loading dataTestId="tariff-swiper-loading" />);
    expect(screen.getAllByTestId("tariff-swiper-loading")).toBeTruthy();
  });

  test("Values should be matching", () => {
    const tree = renderer.create(
      <TariffSwiper
        loading={false}
        title="Tarifa de corretagem"
        value="0,00"
        icon={<Exchange.Web fill="#000" height={32} width={32} />}
        isSmaller={true}
        region="br"
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      title: "Tarifa de corretagem",
      value: "0,00",
      icon: <Exchange.Web fill="#000" height={32} width={32} />,
      isSmaller: true,
      region: "br",
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <TariffSwiper
          loading={false}
          title="Tarifa de corretagem"
          value="0,00"
          icon={<Exchange.Web fill="#000" height={32} width={32} />}
          isSmaller={false}
          region="br"
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
