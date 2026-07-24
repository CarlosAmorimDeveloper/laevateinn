import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
import { IBalanceWithdrawItem } from "./types";
export * from "./types";

/**
 * BalanceWithdrawItem
 * @example
 * <BalanceWithdrawItem
      title="Total investido"
      titleFontSize={12}
      value="12.054,80"
      valueFontSize={28}
      currency={<CurrencyBr.Web width={32} height={32} />}
      icon={<Info.Web width={32} height={32} fill="#65747A" />}
      isVisible={true}
      loading
    />
 * @param title atributo do tipo string para o titulo.
 * @param titleFontSize atributo do tipo number para a fonte do titulo.
 * @param value atributo do tipo string para o valor.
 * @param valueFontSize atributo do tipo number para a fonte do valor.
 * @param currency atributo do tipo ReactNode para o icone da moeda.
 * @param icon atributo do tipo ReactNode para o icone de informação (info).
 * @param isVisible atributo do tipo boolean para mostrar ou esconder o valor.
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function BalanceWithdrawItem({
  loading = false,
  className,
  dataComponent = "BalanceWithdrawItem",
  title,
  titleFontSize,
  icon,
  value,
  valueFontSize,
  currency,
  isVisible = true,
  dataTestId,
}: IBalanceWithdrawItem) {
  const isNegative = value && value[0] === "-";
  const isPositive = value && value[0] === "+";

  const inspectClassName = classNames(
    "BalanceWithdrawItem-Phoenix",
    { loading, isNegative: isNegative, isPositive: isPositive },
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
            <Skeleton className="ds-balance-withdraw-skeleton" />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Box className="ds-balance-withdraw-title-wrapper">
            <Text
              className="ds-balance-withdraw-title"
              style={{ fontSize: titleFontSize }}
            >
              {Boolean(title) && title}
            </Text>
            {icon}
          </Box>

          <Box className="ds-balance-withdraw-value-wrapper">
            {currency}

            {isVisible ? (
              <Text
                className="ds-balance-withdraw-value"
                style={{ fontSize: valueFontSize }}
              >
                {Boolean(value) && value}
              </Text>
            ) : (
              <SensitiveInfo
                className="ds-balance-withdraw-value-sensitive"
                maxWidth={92}
                height={8}
                backgroundColor="#ccf5cc"
              />
            )}
          </Box>
        </Box>
      );
    },
    [
      dataComponent,
      inspectClassName,
      dataTestId,
      titleFontSize,
      title,
      icon,
      currency,
      isVisible,
      valueFontSize,
      value,
    ]
  );

  return renderContent(loading);
}
