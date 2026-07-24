import classNames from "classnames";
import { useCallback } from "react";
import { StatusTag } from "../../../dash/composites/StatusTag/StatusTag";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IMovementsItem } from "./types";
export * from "./types";

/**
 * MovementsItem
 * @example
 *   <MovementsItem
      loading={false}
      error=''
      date="10/09/2022"
      hour="13:15"
      type="Compra"
      orderType="A mercado"
      ticker="JBSS3"
      ammount="100"
      value="R$ 26,42"
      totalValue="R$ 100.000,00"
      orderStatus="in-progress"
      orderStatusName="Em andamento"
     />
 * @param loading atributo do tipo boolean.
 * @param error atributo do tipo string.
 * @param date atributo do tipo string.
 * @param hour atributo do tipo string.
 * @param type atributo do tipo string.
 * @param orderType atributo do tipo string.
 * @param ticker atributo do tipo string.
 * @param ammount atributo do tipo string.
 * @param value atributo do tipo string.
 * @param totalValue atributo do tipo string.
 * @param orderStatus atributo do tipo select.
 * @param orderStatusName atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function MovementsItem({
  ammount,
  className,
  dataComponent = "MovementsItem",
  date,
  error = "",
  hour,
  loading = false,
  orderStatus,
  orderStatusName,
  orderType,
  ticker,
  totalValue,
  type,
  value,
  dataTestId,
}: IMovementsItem) {
  const inspectClassName = classNames("MovementsItem-Phoenix", className);

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            dataTestId={dataTestId}
          >
            <Skeleton width={85} height={32} borderRadius={12} />
            <Skeleton width={85} height={32} borderRadius={12} />
            <Skeleton width={85} height={32} borderRadius={12} />
            <Skeleton width={85} height={32} borderRadius={12} />
            <Skeleton width={85} height={32} borderRadius={12} />
            <Skeleton width={85} height={32} borderRadius={12} />
            <Skeleton width={85} height={32} borderRadius={12} />
            <Skeleton width={85} height={32} borderRadius={12} />
            <StatusTag loading={loading} />
          </Box>
        );
      }
      if (error) {
        return <Text dataTestId={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          {Boolean(date) && (
            <Box className="ds-movements-box-date">
              <Text>{date}</Text>
            </Box>
          )}
          {Boolean(hour) && (
            <Box className="ds-movements-box-hour">
              <Text>{hour}</Text>
            </Box>
          )}
          {Boolean(type) && (
            <Box className="ds-movements-box-type">
              <Text>{type}</Text>
            </Box>
          )}
          {Boolean(orderType) && (
            <Box className="ds-movements-box-order-type">
              <Text>{orderType}</Text>
            </Box>
          )}
          {Boolean(ticker) && (
            <Box className="ds-movements-box-ticker">
              <Text>{ticker}</Text>
            </Box>
          )}
          {Boolean(ammount) && (
            <Box className="ds-movements-box-ammount">
              <Text>{ammount}</Text>
            </Box>
          )}
          {Boolean(value) && (
            <Box className="ds-movements-box-value">
              <Text>{value}</Text>
            </Box>
          )}
          {Boolean(totalValue) && (
            <Box className="ds-movements-box-total-value">
              <Text>{totalValue}</Text>
            </Box>
          )}
          {Boolean(orderStatus) && Boolean(orderStatusName) && (
            <Box className="ds-movements-box-status">
              <StatusTag name={orderStatusName} status={orderStatus} />
            </Box>
          )}
        </Box>
      );
    },
    [
      ammount,
      dataComponent,
      dataTestId,
      date,
      hour,
      inspectClassName,
      orderStatus,
      orderStatusName,
      orderType,
      ticker,
      totalValue,
      type,
      value,
    ]
  );

  return renderContent(error, loading);
}
