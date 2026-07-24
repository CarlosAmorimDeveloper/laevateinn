import { ArrowSwapSmall } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IMovementsHeader } from "./types";
export * from "./types";

/**
 * MovementsHeader
 * @example
 *   <MovementsHeader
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
       onOrderStatusClick={{() => alert("orderStatus")}}
       onOrderTypeClick={() => alert("orderType")}
       onTickerClick={() => alert("ticker")}
       onTotalValueClick={() => alert("totalValue")}
       onTypeClick={() => alert("type")}
       onValueClick={() => alert("value")}
       ammountIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
       dateIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
       hourIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
       orderStatusIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
       orderTypeIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
       tickerIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
       totalValueIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
       typeIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
       valueIcon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
     />
 * @param ammountIcon atributo do tipo JSX.Element.
 * @param ammountTitle atributo do tipo string.
 * @param dateIcon atributo do tipo JSX.Element.
 * @param dateTitle atributo do tipo string.
 * @param error atributo do tipo string.
 * @param hourIcon atributo do tipo JSX.Element.
 * @param hourTitle atributo do tipo string.
 * @param loading atributo do tipo boolean.
 * @param onAmmountClick atributo do tipo function.
 * @param onDateClick atributo do tipo function.
 * @param onHourClick atributo do tipo function.
 * @param onOrderStatusClick atributo do tipo function.
 * @param onOrderTypeClick atributo do tipo function.
 * @param onTickerClick atributo do tipo function.
 * @param onTotalValueClick atributo do tipo function.
 * @param onTypeClick atributo do tipo function.
 * @param onValueClick atributo do tipo function.
 * @param orderStatusIcon atributo do tipo JSX.Element.
 * @param orderStatusTitle atributo do tipo string.
 * @param orderTypeIcon atributo do tipo JSX.Element.
 * @param orderTypeTitle atributo do tipo string.
 * @param tickerIcon atributo do tipo JSX.Element.
 * @param tickerTitle atributo do tipo string.
 * @param totalValueIcon atributo do tipo JSX.Element.
 * @param totalValueTitle atributo do tipo string.
 * @param typeIcon atributo do tipo JSX.Element.
 * @param typeTitle atributo do tipo string.
 * @param valueIcon atributo do tipo JSX.Element.
 * @param valueTitle atributo do tipo string.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function MovementsHeader({
  ammountIcon,
  ammountTitle,
  className,
  dataComponent = "MovementsHeader",
  dateIcon,
  dateTitle,
  error = "",
  hourIcon,
  hourTitle,
  loading = false,
  onAmmountClick,
  onDateClick,
  onHourClick,
  onOrderStatusClick,
  onOrderTypeClick,
  onTickerClick,
  onTotalValueClick,
  onTypeClick,
  onValueClick,
  orderStatusIcon = (
    <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />
  ),
  orderStatusTitle,
  orderTypeIcon,
  orderTypeTitle,
  tickerIcon,
  tickerTitle,
  totalValueIcon,
  totalValueTitle,
  typeIcon,
  typeTitle,
  valueIcon,
  valueTitle,
  dataTestId,
}: IMovementsHeader) {
  const inspectClassName = classNames("MovementsHeader-Phoenix", className);
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          {Boolean(dateTitle) && (
            <Box
              className="ds-movements-header-box-date"
              onClick={onDateClick}
              data-testid="movements-header-date-click"
            >
              <Text>{dateTitle}</Text>
              {dateIcon}
            </Box>
          )}
          {Boolean(hourTitle) && (
            <Box
              className="ds-movements-header-box-hour"
              onClick={onHourClick}
              data-testid="movements-header-hour-click"
            >
              <Text>{hourTitle}</Text>
              {hourIcon}
            </Box>
          )}
          {Boolean(typeTitle) && (
            <Box
              className="ds-movements-header-box-type"
              onClick={onTypeClick}
              data-testid="movements-header-type-click"
            >
              <Text>{typeTitle}</Text>
              {typeIcon}
            </Box>
          )}
          {Boolean(orderTypeTitle) && (
            <Box
              className="ds-movements-header-box-order-type"
              onClick={onOrderTypeClick}
              data-testid="movements-header-order-type-click"
            >
              <Text>{orderTypeTitle}</Text>
              {orderTypeIcon}
            </Box>
          )}
          {Boolean(tickerTitle) && (
            <Box
              className="ds-movements-header-box-ticker"
              onClick={onTickerClick}
              data-testid="movements-header-ticker-click"
            >
              <Text>{tickerTitle}</Text>
              {tickerIcon}
            </Box>
          )}
          {Boolean(ammountTitle) && (
            <Box
              className="ds-movements-header-box-ammount"
              onClick={onAmmountClick}
              data-testid="movements-header-amount-click"
            >
              <Text>{ammountTitle}</Text>
              {ammountIcon}
            </Box>
          )}
          {Boolean(valueTitle) && (
            <Box
              className="ds-movements-header-box-value"
              onClick={onValueClick}
              data-testid="movements-header-value-click"
            >
              <Text>{valueTitle}</Text>
              {valueIcon}
            </Box>
          )}
          {Boolean(totalValueTitle) && (
            <Box
              className="ds-movements-header-box-total-value"
              onClick={onTotalValueClick}
              data-testid="movements-header-total-value-click"
            >
              <Text>{totalValueTitle}</Text>
              {totalValueIcon}
            </Box>
          )}
          {Boolean(orderStatusTitle) && (
            <Box
              className="ds-movements-header-box-status"
              onClick={onOrderStatusClick}
              data-testid="movements-header-order-status-click"
            >
              <Text>{orderStatusTitle}</Text>
              {orderStatusIcon}
            </Box>
          )}
        </Box>
      );
    },

    [
      ammountIcon,
      ammountTitle,
      dataComponent,
      dataTestId,
      dateIcon,
      dateTitle,
      hourIcon,
      hourTitle,
      inspectClassName,
      onAmmountClick,
      onDateClick,
      onHourClick,
      onOrderStatusClick,
      onOrderTypeClick,
      onTickerClick,
      onTotalValueClick,
      onTypeClick,
      onValueClick,
      orderStatusIcon,
      orderStatusTitle,
      orderTypeIcon,
      orderTypeTitle,
      tickerIcon,
      tickerTitle,
      totalValueIcon,
      totalValueTitle,
      typeIcon,
      typeTitle,
      valueIcon,
      valueTitle,
    ]
  );

  return renderContent(error, loading);
}
