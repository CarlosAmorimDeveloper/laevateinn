import { Copy } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IBankData } from "./types";
export * from "./types";

/**
 * BankData
 * @example
 *   <BankData
      accountDescription="Número da conta"
      accountIcon={<Copy.Web fill="#3333" width={18} height={20} />}
      accountTitle="000000203-3"
      agencyDescription="Agência"
      agencyIcon={<Copy.Web fill="#3333" width={18} height={20} />}
      agencyTitle="00001"
      bankDescription="Banco"
      bankIcon={<Copy.Web fill="#3333" width={18} height={20} />}
      bankTitle="469 - Liga Invest"
      loading={false}
      onAccountClick={() => alert("Account")}
      onAgencyClick={() => alert("Agency")}
      onBankClick={() => alert("Bank")}
    />

 *@param accountDescription atributo do tipo string.
 *@param accountIcon atributo do tipo string.
 *@param accountTitle atributo do tipo string.
 *@param agencyDescription atributo do tipo string.
 *@param agencyIcon atributo do tipo string.
 *@param agencyTitle atributo do tipo string.
 *@param bankDescription atributo do tipo string.
 *@param bankIcon atributo do tipo string.
 *@param bankTitle atributo do tipo string.
 *@param iconName atributo do tipo string.
 *@param loading atributo do tipo boolean.
 *@param onAccountClick atributo do tipo function.
 *@param onAgencyClick atributo do tipo function.
 *@param onBankClick atributo do tipo function.
 * @returns retorna um JSX.Element.
 */

export function BankData({
  accountDescription,
  accountIcon = <Copy.Web fill="#333333" width={18} height={20} />,
  accountTitle,
  agencyDescription,
  agencyIcon = <Copy.Web fill="#333333" width={18} height={20} />,
  agencyTitle,
  bankDescription,
  bankIcon = <Copy.Web fill="#333333" width={18} height={20} />,
  bankTitle,
  className,
  dataComponent = "BankData",
  loading = false,
  onAccountClick,
  onAgencyClick,
  onBankClick,
  dataTestId,
}: IBankData) {
  const inspectClassName = classNames(
    "BankData-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Box className="ds-bank-data-up-container">
              <Skeleton className="ds-skeleton-label" />
              <Skeleton className="ds-skeleton-value" />
            </Box>
            <Box className="ds-bank-data-container">
              <Skeleton className="ds-skeleton-label" />
              <Skeleton className="ds-skeleton-value" />
            </Box>
            <Box className="ds-bank-data-container">
              <Skeleton className="ds-skeleton-label" />
              <Skeleton className="ds-skeleton-value" />
            </Box>
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Box className="ds-bank-data-up-container">
            <Box className="ds-left-container">
              {Boolean(bankTitle) && (
                <Text className="ds-left-title">{bankTitle}</Text>
              )}
              {Boolean(bankDescription) && (
                <Text className="ds-left-description">{bankDescription}</Text>
              )}
            </Box>
            {onBankClick && (
              <Box data-testid="bank-data-on-bank-click" onClick={onBankClick}>
                {bankIcon}
              </Box>
            )}
          </Box>
          <Box className="ds-bank-data-container">
            <Box className="ds-left-container">
              {Boolean(agencyTitle) && (
                <Text className="ds-left-title">{agencyTitle}</Text>
              )}
              {Boolean(agencyDescription) && (
                <Text className="ds-left-description">{agencyDescription}</Text>
              )}
            </Box>
            {onAgencyClick && (
              <Box
                data-testid="bank-data-on-agency-click"
                onClick={onAgencyClick}
              >
                {agencyIcon}
              </Box>
            )}
          </Box>
          <Box className="ds-bank-data-container">
            <Box className="ds-left-container">
              {Boolean(accountTitle) && (
                <Text className="ds-left-title">{accountTitle}</Text>
              )}
              {Boolean(accountDescription) && (
                <Text className="ds-left-description">
                  {accountDescription}
                </Text>
              )}
            </Box>
            {onAccountClick && (
              <Box
                data-testid="bank-data-on-account-click"
                onClick={onAccountClick}
              >
                {accountIcon}
              </Box>
            )}
          </Box>
        </Box>
      );
    },
    [
      accountDescription,
      accountIcon,
      accountTitle,
      agencyDescription,
      agencyIcon,
      agencyTitle,
      bankDescription,
      bankIcon,
      bankTitle,
      dataComponent,
      dataTestId,
      inspectClassName,
      onAccountClick,
      onAgencyClick,
      onBankClick,
    ]
  );

  return renderContent(loading);
}
