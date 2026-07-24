import {
  DangerOutline,
  FeedbackInfo,
  FeedbackSuccess,
  FeedbackWarning,
} from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import "./styles.less";
import { IOrderDetails } from "./types";
export * from "./types";

/**
 * OrderDetails
 * @example
 *   <OrderDetails
        title={"Nike"}
        ticker={"NKE"}
        label={"Executado"}
        type="execute"
        loading
        error={'error'}
    />
 * @param title atributo do tipo string.
 * @param tickerImage atributo do tipo string.
 * @param ticker atributo do tipo string.
 * @param label atributo do tipo string.
 * @param type atributo do tipo string.
 * @param loading atributo do tipo boolean
 * @param error atributo do tipo string. Valor padrão: ''
 * @returns retorna um JSX.Element.
 */

export function OrderDetails({
  error = "",
  loading = false,
  className,
  dataComponent = "OrderDetails",
  title,
  ticker,
  label,
  tickerImage,
  type,
  dataTestId,
}: IOrderDetails) {
  const inspectClassName = classNames(
    "OrderDetails-Picpay",
    { loading },
    type,
    className
  );

  const renderIcon = useCallback(
    (type?: "execute" | "canceled" | "opened" | "partial-executed") => {
      if (type === "canceled")
        return <DangerOutline.Web fill="#FA2724" width={14} height={14} />;
      if (type === "opened")
        return <FeedbackInfo.Web fill="#4F77FF" width={15} height={15} />;
      if (type === "partial-executed")
        return <FeedbackWarning.Web fill="#F7B228" width={15} height={15} />;
      return <FeedbackSuccess.Web fill="#318C6E" width={15} height={15} />;
    },
    []
  );

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box className={inspectClassName} data-testid={dataTestId}>
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton-ticker" />
              <Skeleton className="ds-skeleton-title" />
              <Box className="ds-skeleton-footer">
                <Skeleton className="ds-skeleton-tag" />
              </Box>
            </Box>
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Box className="ds-container">
            <Box className="ds-box-icon-ticker">
              <ImageTicker
                tickerFallback={title}
                src={tickerImage}
                className="ds-icon-ticker"
              />
            </Box>

            <Box className="ds-box-description">
              <Text className="ds-title">{title}</Text>
              <Box className="ds-box-ticker">
                <Text className="ds-ticker">{ticker}</Text>
              </Box>
            </Box>
          </Box>
          <Box className="ds-tag">
            {renderIcon(type)}
            <Text className="ds-label">{label}</Text>
          </Box>
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      inspectClassName,
      label,
      renderIcon,
      ticker,
      tickerImage,
      title,
      type,
    ]
  );

  return renderContent(error, loading);
}
