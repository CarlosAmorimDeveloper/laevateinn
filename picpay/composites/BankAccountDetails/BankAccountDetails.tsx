import { Edit } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import "./styles.less";
import { IBankAccountDetails } from "./types";
export * from "./types";

/**
 * BankAccountDetails
 * @example
 *   <BankAccountDetails
      error={'error'}
      loading
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function BankAccountDetails({
  error = "",
  loading = false,
  className,
  dataComponent = "BankAccountDetails",
  tickerImage,
  title,
  name,
  agency,
  account,
  icon = <Edit.Web height={20} width={20} fill="#333333" />,
  onClickEdit,
  dataTestId,
}: IBankAccountDetails) {
  const inspectClassName = classNames(
    "BankAccountDetails-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box className={inspectClassName} data-testid={dataTestId}>
            <Skeleton className="ds-skeleton-ticker" />
            <Box className="ds-skeleton-box-info">
              <Skeleton className="ds-skeleton-informations" />
            </Box>
            <Box>
              <Skeleton className="ds-skeleton-icon" />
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
            <Box className="ds-box-ticker-image">
              <ImageTicker
                tickerFallback="P"
                src={tickerImage}
                className="ds-ticker-image"
              />
            </Box>

            <Box className="ds-informations">
              <Text className="ds-title">{title}</Text>
              <Text className="ds-name">{name}</Text>
              <Text className="ds-agency">{agency}</Text>
              <Text className="ds-account">{account}</Text>
            </Box>
            {onClickEdit && (
              <Box
                className="ds-box-icon"
                data-testid="bank-account-details-onclick"
                onClick={onClickEdit}
              >
                {icon}
              </Box>
            )}
          </Box>
        </Box>
      );
    },
    [
      account,
      agency,
      dataComponent,
      dataTestId,
      icon,
      inspectClassName,
      name,
      onClickEdit,
      tickerImage,
      title,
    ]
  );

  return renderContent(error, loading);
}
