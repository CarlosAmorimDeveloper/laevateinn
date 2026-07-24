import { CalendarOutline } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { InformsMarketItem } from "../InformsMarketItem";

describe("InformsMarketItem", () => {
  test("Component should render", () => {
    render(<InformsMarketItem dataTestId="informs-market-item" />);
    expect(screen.getByTestId("informs-market-item")).toBeTruthy();
  });

  test("Loading statement should be rendered", () => {
    render(
      <InformsMarketItem loading dataTestId="informs-market-item-loading" />
    );
    expect(screen.getByTestId("informs-market-item-loading")).toBeTruthy();
  });

  test("onShareClick should be fired", () => {
    const handleClick = jest.fn();

    render(<InformsMarketItem onShareClick={handleClick} />);
    fireEvent.click(screen.getByTestId("informs-market-item-click"));

    expect(handleClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();

    const tree = renderer.create(
      <InformsMarketItem
        day="18"
        month="abr"
        title="Comunicado ao Mercado"
        description="Realização da Assembleia Geral Ordinária"
        descripitionFontWeight={700}
        descripitionMarginBottom={24}
        calendarIcon={<CalendarOutline.Web width={16} height={16} />}
        onShareClick={handleClick}
        period="03/03/2022"
        periodUndefined="Horário indefinido"
        loading={false}
      />
    ).root;
    expect(tree.props).toMatchObject({
      day: "18",
      month: "abr",
      title: "Comunicado ao Mercado",
      description: "Realização da Assembleia Geral Ordinária",
      descripitionFontWeight: 700,
      descripitionMarginBottom: 24,
      calendarIcon: <CalendarOutline.Web width={16} height={16} />,
      onShareClick: handleClick,
      period: "03/03/2022",
      periodUndefined: "Horário indefinido",
      loading: false,
    });
  });

  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <InformsMarketItem
          day="18"
          month="abr"
          title="Comunicado ao Mercado"
          description="Realização da Assembleia Geral Ordinária"
          descripitionFontWeight={700}
          descripitionMarginBottom={24}
          calendarIcon={<CalendarOutline.Web width={16} height={16} />}
          onShareClick={() => {}}
          period="03/03/2022"
          periodUndefined="Horário indefinido"
          loading={false}
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
