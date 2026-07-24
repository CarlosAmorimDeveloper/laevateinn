import { ArrowSwapSmall } from "@laevateinn/temple/liga";
import { fireEvent, render, screen } from "@testing-library/react";
import renderer from "react-test-renderer";
import { MovementsHeader } from "../MovementsHeader";

describe("AttendanceClientHeader", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <MovementsHeader
          loading={false}
          error=""
          dateTitle="Data"
          hourTitle="Hora"
          typeTitle="Tipo"
          orderTypeTitle="Tipo de ordem"
          tickerTitle="Produto"
          ammountTitle="Qtd."
          valueTitle="Valor Unit."
          totalValueTitle="Total"
          orderStatusTitle="Status da ordem"
          onAmmountClick={() => alert("ammount")}
          onDateClick={() => alert("date")}
          onHourClick={() => alert("hour")}
          onOrderStatusClick={() => alert("orderStatus")}
          onOrderTypeClick={() => alert("orderType")}
          onTickerClick={() => alert("ticker")}
          onTotalValueClick={() => alert("totalValue")}
          onTypeClick={() => alert("type")}
          onValueClick={() => alert("value")}
          ammountIcon={
            <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
          }
          dateIcon={
            <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
          }
          hourIcon={
            <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
          }
          orderStatusIcon={
            <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
          }
          orderTypeIcon={
            <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
          }
          tickerIcon={
            <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
          }
          totalValueIcon={
            <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
          }
          typeIcon={
            <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
          }
          valueIcon={
            <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
          }
        />
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  test("Should render loading statement", () => {
    render(<MovementsHeader loading dataTestId="movements-header-loading" />);
    expect(screen.getAllByTestId("movements-header-loading")).toBeTruthy();
  });

  test("Should render error statement", () => {
    render(
      <MovementsHeader error="error" dataTestId="movements-header-error" />
    );
    expect(screen.getAllByTestId("movements-header-error")).toBeTruthy();
  });

  test("Should rendered without data", () => {
    render(<MovementsHeader dataTestId="movements-header-without-data" />);
    expect(screen.getAllByTestId("movements-header-without-data")).toBeTruthy();
  });

  test("Should render fire event amount click", () => {
    const handleAmountClick = jest.fn();
    render(
      <MovementsHeader ammountTitle="Qtd." onAmmountClick={handleAmountClick} />
    );

    fireEvent.click(screen.getByTestId("movements-header-amount-click"));
    expect(handleAmountClick).toHaveBeenCalled();
  });

  test("Should render fire event date click", () => {
    const handleDateClick = jest.fn();
    render(<MovementsHeader dateTitle="Data" onDateClick={handleDateClick} />);

    fireEvent.click(screen.getByTestId("movements-header-date-click"));
    expect(handleDateClick).toHaveBeenCalled();
  });

  test("Should render fire event hour click", () => {
    const handleHourClick = jest.fn();
    render(<MovementsHeader hourTitle="Hora" onHourClick={handleHourClick} />);

    fireEvent.click(screen.getByTestId("movements-header-hour-click"));
    expect(handleHourClick).toHaveBeenCalled();
  });

  test("Should render fire event order status click", () => {
    const handleOrderStatusClick = jest.fn();
    render(
      <MovementsHeader
        orderStatusTitle="Status da ordem"
        onOrderStatusClick={handleOrderStatusClick}
      />
    );

    fireEvent.click(screen.getByTestId("movements-header-order-status-click"));
    expect(handleOrderStatusClick).toHaveBeenCalled();
  });

  test("Should render fire event order type click", () => {
    const handleOrderTypeClick = jest.fn();
    render(
      <MovementsHeader
        orderTypeTitle="Tipo de ordem"
        onOrderTypeClick={handleOrderTypeClick}
      />
    );

    fireEvent.click(screen.getByTestId("movements-header-order-type-click"));
    expect(handleOrderTypeClick).toHaveBeenCalled();
  });

  test("Should render fire event ticker click", () => {
    const handleTickerClick = jest.fn();
    render(
      <MovementsHeader
        tickerTitle="Produto"
        onTickerClick={handleTickerClick}
      />
    );

    fireEvent.click(screen.getByTestId("movements-header-ticker-click"));
    expect(handleTickerClick).toHaveBeenCalled();
  });

  test("Should render fire event total value click", () => {
    const handleTotalValueClick = jest.fn();
    render(
      <MovementsHeader
        totalValueTitle="Total"
        onTotalValueClick={handleTotalValueClick}
      />
    );

    fireEvent.click(screen.getByTestId("movements-header-total-value-click"));
    expect(handleTotalValueClick).toHaveBeenCalled();
  });

  test("Should render fire event type click", () => {
    const handleTypeClick = jest.fn();
    render(<MovementsHeader typeTitle="Tipo" onTypeClick={handleTypeClick} />);

    fireEvent.click(screen.getByTestId("movements-header-type-click"));
    expect(handleTypeClick).toHaveBeenCalled();
  });

  test("Should render fire event value click", () => {
    const handleValueClick = jest.fn();
    render(
      <MovementsHeader
        valueTitle="Valor Unit."
        onValueClick={handleValueClick}
      />
    );

    fireEvent.click(screen.getByTestId("movements-header-value-click"));
    expect(handleValueClick).toHaveBeenCalled();
  });

  test("Values should be matching", () => {
    const handleClick = jest.fn();
    const tree = renderer.create(
      <MovementsHeader
        loading={false}
        error=""
        dateTitle="Data"
        hourTitle="Hora"
        typeTitle="Tipo"
        orderTypeTitle="Tipo de ordem"
        tickerTitle="Produto"
        ammountTitle="Qtd."
        valueTitle="Valor Unit."
        totalValueTitle="Total"
        orderStatusTitle="Status da ordem"
        onAmmountClick={handleClick}
        onDateClick={handleClick}
        onHourClick={handleClick}
        onOrderStatusClick={handleClick}
        onOrderTypeClick={handleClick}
        onTickerClick={handleClick}
        onTotalValueClick={handleClick}
        onTypeClick={handleClick}
        onValueClick={handleClick}
        ammountIcon={
          <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
        }
        dateIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        hourIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        orderStatusIcon={
          <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
        }
        orderTypeIcon={
          <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
        }
        tickerIcon={
          <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
        }
        totalValueIcon={
          <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
        }
        typeIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        valueIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
      />
    ).root;
    expect(tree.props).toMatchObject({
      loading: false,
      error: "",
      dateTitle: "Data",
      hourTitle: "Hora",
      typeTitle: "Tipo",
      orderTypeTitle: "Tipo de ordem",
      tickerTitle: "Produto",
      ammountTitle: "Qtd.",
      valueTitle: "Valor Unit.",
      totalValueTitle: "Total",
      orderStatusTitle: "Status da ordem",
      onAmmountClick: handleClick,
      onDateClick: handleClick,
      onHourClick: handleClick,
      onOrderStatusClick: handleClick,
      onOrderTypeClick: handleClick,
      onTickerClick: handleClick,
      onTotalValueClick: handleClick,
      onTypeClick: handleClick,
      onValueClick: handleClick,
      ammountIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
      dateIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
      hourIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
      orderStatusIcon: (
        <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
      ),
      orderTypeIcon: (
        <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
      ),
      tickerIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
      totalValueIcon: (
        <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
      ),
      typeIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
      valueIcon: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />,
    });
  });
});
