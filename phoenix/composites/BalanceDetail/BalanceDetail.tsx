import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { BalanceWithdrawItem } from "../BalanceWithdrawItem";
import "./styles.less";
import { IBalanceDetail } from "./types";
export * from "./types";

/**
 * BalanceDetail
 * @example
 * <BalanceDetail
      title="Quarta | 17 agosto"
      titleFontSize={14}
      value="+ 124,37"
      valueFontSize={20}
      currency={<CurrencyBr.Web width={32} height={32} />}
      icon={<Info.Web width={32} height={32} fill="#65747A" />}
      loading
    />
 * @param title atributo do tipo string para o titulo.
 * @param titleFontSize atributo do tipo number para a fonte do titulo.
 * @param value atributo do tipo string para o valor.
 * @param valueFontSize atributo do tipo number para a fonte do valor.
 * @param currency atributo do tipo ReactNode para o icone da moeda.
 * @param icon atributo do tipo ReactNode para o icone de informação (info).
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function BalanceDetail({
  loading = false,
  className,
  dataComponent = "BalanceDetail",
  title,
  titleFontSize,
  icon,
  value,
  valueFontSize,
  currency,
  error = "",
  dataTestId,
}: IBalanceDetail) {
  const inspectClassName = classNames(
    "BalanceDetail-Phoenix",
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
            <Skeleton className="ds-balance-detail-skeleton" />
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
          <BalanceWithdrawItem
            title={title}
            titleFontSize={titleFontSize}
            icon={icon}
            value={value}
            valueFontSize={valueFontSize}
            currency={currency}
          />
        </Box>
      );
    },
    [
      currency,
      dataComponent,
      dataTestId,
      error,
      icon,
      inspectClassName,
      title,
      titleFontSize,
      value,
      valueFontSize,
    ]
  );

  return renderContent(loading);
}
