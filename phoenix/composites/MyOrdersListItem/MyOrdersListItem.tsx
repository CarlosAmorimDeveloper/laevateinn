import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IMyOrdersListItem } from "./types";
export * from "./types";
/**
 * MyOrdersListItem
 * @example
 *    <MyOrdersListItem
        statusColor="execute"
        loading= false}
        tag= NIKE24"
        tagName= Nike"
        title= Executada"
        orderTypeLabel= Tipo de pedido"
        orderType= Compra"
        quantityLabel= Quantidade"
        quantity= 200"
        orderUpdateLabel= Atualização"
        date= 11/04/2022 às 16:32"
        labelInformation="Ver mais informações"
        onClickInformation= () => {}}
        error=""
       />

 * @param statusColor atributo do tipo selected. ("execute" | "canceled" | "opened" | "partial-executed")
 * @param tag atributo do tipo string.
 * @param tagName atributo do tipo string.
 * @param title atributo do tipo string.
 * @param orderType atributo do tipo string.
 * @param orderTypeLabel atributo do tipo string.
 * @param quantity atributo do tipo string.
 * @param quantityLabel atributo do tipo string.
 * @param date atributo do tipo string.
 * @param labelInformation atributo do tipo string.
 * @param onClickInformation do tipo function.
 * @param loading do tipo boolean.
 * @param error do tipo string.
 * @returns retorna um JSX.Element.
 */

export function MyOrdersListItem({
  error = "",
  href = "",
  loading = false,
  className,
  dataComponent = "MyOrdersListItem",
  date,
  labelInformation,
  orderType,
  orderTypeLabel,
  orderUpdateLabel,
  quantity,
  quantityLabel,
  tag,
  tagName,
  title,
  onClickInformation,
  statusColor = "execute",
  dataTestId,
}: IMyOrdersListItem) {
  const inspectClassName = classNames(
    "MyOrdersListItem-Phoenix",
    statusColor,
    loading,
    className
  );
  const inspectClassNameSkeleton = classNames("Skeleton", loading, className);

  const renderStatus = useCallback(
    (statusColor?: "execute" | "canceled" | "opened" | "partial-executed") => {
      if (statusColor === "canceled")
        return (
          <Box className="ds-status-container">
            <Text className="ds-status">{Boolean(title) && title}</Text>
          </Box>
        );
      if (statusColor === "opened")
        return (
          <Box className="ds-status-container">
            <Text className="ds-status">{Boolean(title) && title}</Text>
          </Box>
        );
      if (statusColor === "partial-executed")
        return (
          <Box className="ds-status-container">
            <Text className="ds-status">{Boolean(title) && title}</Text>
          </Box>
        );
      return (
        <Box className="ds-status-container">
          <Text className="ds-status" style={{ color: statusColor }}>
            {Boolean(title) && title}
          </Text>
        </Box>
      );
    },
    [title]
  );

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box className={inspectClassNameSkeleton} dataTestId={dataTestId}>
            <Skeleton className="ds-skeleton" />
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
          <Box className="ds-container">
            <Box className="ds-container-content">
              <Text className="ds-ticker-name">{Boolean(tag) && tag}</Text>
              {renderStatus(statusColor)}
            </Box>
            <>
              <Box className="ds-list-item-container">
                <Text className="ds-list-item-description">
                  {Boolean(tagName) && tagName}
                </Text>
                <Text className="ds-list-item-value"></Text>
              </Box>
              <Box className="ds-list-item-container">
                <Text className="ds-list-item-description">
                  {Boolean(orderTypeLabel) && orderTypeLabel}
                </Text>
                <Text className="ds-list-item-value">
                  {Boolean(orderType) && orderType}
                </Text>
              </Box>
              <Box className="ds-list-item-container">
                <Text className="ds-list-item-description">
                  {Boolean(quantityLabel) && quantityLabel}
                </Text>
                <Text className="ds-list-item-value">
                  {Boolean(quantity) && quantity}
                </Text>
              </Box>
              <Box className="ds-list-item-container">
                <Text className="ds-list-item-description">
                  {Boolean(orderUpdateLabel) && orderUpdateLabel}
                </Text>
                <Text className="ds-list-item-value">
                  {Boolean(date) && date}
                </Text>
              </Box>
            </>
          </Box>
          <Box
            onClick={onClickInformation}
            dataTestId="my-orders-list-item-click"
            className="ds-container-footer"
          >
            <Text className="ds-text-footer">
              {Boolean(labelInformation) && labelInformation}
            </Text>
          </Box>
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      date,
      inspectClassName,
      inspectClassNameSkeleton,
      labelInformation,
      onClickInformation,
      orderType,
      orderTypeLabel,
      orderUpdateLabel,
      quantity,
      quantityLabel,
      renderStatus,
      statusColor,
      tag,
      tagName,
    ]
  );

  return renderContent(error, loading);
}
