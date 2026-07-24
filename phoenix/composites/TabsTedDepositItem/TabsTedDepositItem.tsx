import { CopyLeft } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ITabsTedDepositItem } from "./types";
export * from "./types";

/**
 * TabsTedDepositItem
 * @example
 *   <TabsTedDepositItem
          loading={false}
          error=""
          labelBank="Banco"
          bank="368 - Liga invest"
          labelClientNumber="Número de cliente"
          clientNumber="25316879"
          labelAgency="Agência"
          agency="00001"
          labelAccount="Conta corrente"
          account="1234567-8"
          bankClick={() => alert("Click Banco")}
          clientNumberClick={() => alert("Click Cliente")}
          agencyClick={() => alert("Click Agência")}
          accountClick={() => alert("Click Conta")}
    />
 * @param labelBank atributo do tipo string.
 * @param bank atributo do tipo string.
 * @param labelClientNumber atributo do tipo string.
 * @param clientNumber atributo do tipo string.
 * @param labelAgency atributo do tipo string.
 * @param agency atributo do tipo string.
 * @param labelAccount atributo do tipo string.
 * @param account atributo do tipo string.
 * @param clientNumberClick atributo do tipo function.
 * @param agencyClick atributo do tipo function.
 * @param accountClick atributo do tipo function.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function TabsTedDepositItem({
  error = "",
  loading = false,
  className,
  account,
  accountClick,
  agency,
  agencyClick,
  bank,
  clientNumber,
  clientNumberClick,
  labelAccount,
  labelAgency,
  bankClick,
  labelBank,
  labelClientNumber,
  dataComponent = "TabsTedDepositItem",
  dataTestId,
}: ITabsTedDepositItem) {
  const inspectClassName = classNames(
    "TabsTedDepositItem-Phoenix",
    { loading },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          <Box className="ds-color">
            <Skeleton className="ds-skeleton" />
          </Box>
          <Box className="ds-transparent">
            <Skeleton className="ds-skeleton" />
          </Box>
          <Box className="ds-color">
            <Skeleton className="ds-skeleton" />
          </Box>
          <Box className="ds-transparent">
            <Skeleton className="ds-skeleton" />
          </Box>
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
        <Box className="ds-color">
          <CopyLeft.Web
            fill="#00CB00"
            className="ds-icon-copy"
            onClick={bankClick}
            data-testid="search-client-item-bank-click"
          />
          <Box className="ds-box">
            <Text className="ds-title">{labelBank}</Text>
            <Text className="ds-label">{bank}</Text>
          </Box>
        </Box>

        <Box className="ds-transparent">
          <CopyLeft.Web
            fill="#00CB00"
            className="ds-icon-copy"
            onClick={clientNumberClick}
            data-testid="search-client-item-client-number-click"
          />
          <Box>
            <Text className="ds-title">{labelClientNumber}</Text>
            <Text className="ds-label">{clientNumber}</Text>
          </Box>
        </Box>

        <Box className="ds-color">
          <CopyLeft.Web
            fill="#00CB00"
            className="ds-icon-copy"
            onClick={agencyClick}
            data-testid="search-client-item-agency-click"
          />
          <Box>
            <Text className="ds-title">{labelAgency}</Text>
            <Text className="ds-label">{agency}</Text>
          </Box>
        </Box>

        <Box className="ds-transparent">
          <CopyLeft.Web
            fill="#00CB00"
            className="ds-icon-copy"
            onClick={accountClick}
            data-testid="search-client-item-account-click"
          />
          <Box>
            <Text className="ds-title">{labelAccount}</Text>
            <Text className="ds-label">{account}</Text>
          </Box>
        </Box>
      </Box>
    );
  }, [
    account,
    accountClick,
    agency,
    agencyClick,
    bank,
    bankClick,
    clientNumber,
    clientNumberClick,
    dataComponent,
    dataTestId,
    error,
    inspectClassName,
    labelAccount,
    labelAgency,
    labelBank,
    labelClientNumber,
    loading,
  ]);

  return renderContent();
}
