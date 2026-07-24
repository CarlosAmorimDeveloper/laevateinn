import {
  EyeClosed,
  EyeOpen,
  FeedbackInfo,
  Refresh,
} from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ProgressBar } from "../ProgressBar";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
import { IOverviewContent } from "./types";
export * from "./types";

/**
 * OverviewContent
 * @example
 *    <OverviewContent
          title="Total carteira Brazuca "
          percentage={30}
          amount="R$ 15.084,74"
          investedAmountLabel="Valor investido"
          investedAmount="R$ 10.000,74"
          balanceLabel="Saldo em conta"
          balance="R$ 5.084,00"
          originValue="U$ 1.00"
          convertedValue="R$ 5,0991"
          onClickSensitiveInfo={() => {}}
          sensitiveInfo={false}
          providerLabel="Plataforma"
          region="br"
          textColor="white"
          loading={true}
        />
 * @param iconFlag exibir bandeira do pais.
 * @param title atributo do tipo string.
 * @param percentage atributo do tipo number para a % da barra de progresso.
 * @param amount valor total.
 * @param investedAmountLabel atributo do tipo string.
 * @param investedAmount valor investido.
 * @param balanceLabel atributo do tipo string.
 * @param balance saldo em conta.
 * @param originValue passando este campo, será mostrado o label de valor a ser convertido.
 * @param convertedValue cotação da conversão.
 * @param onClickSensitiveInfo onPress para o clique do icone "olho".
 * @param sensitiveInfo controla a exibição dos campos de valores.
 * @param providerLabel passando este campo, será mostrado o label para informação de plataforma parceira
 * @param iconProvider icone da plataforma parceira.
 * @param region 'br | us'.
 * @param textColor renderiza a cor dos textos entre branco e preto (padrão figma)
 * @param loading atributo do tipo boolean
 * @param dataTestId atributo do tipo string
 * @returns retorna um JSX.Element.
 */

export function OverviewContent({
  amount,
  balance,
  balanceLabel,
  className,
  convertedValue,
  dataComponent = "OverviewContent",
  iconFlag,
  iconProvider,
  investedAmount,
  investedAmountLabel,
  loading = false,
  onClickInfo,
  onClickSensitiveInfo,
  originValue,
  percentage,
  providerLabel,
  region = "br",
  sensitiveInfo = false,
  textColor = "black",
  title,
  dataTestId,
}: IOverviewContent) {
  const inspectClassName = classNames(
    "OverviewContent-Picpay",
    region,
    textColor,
    className
  );

  const isTextColorWhite = textColor === "white";

  const renderSensitive = useCallback(
    (value?: string | null, className?: string) => {
      if (sensitiveInfo) {
        return (
          <Box className="ds-box-color-sensitive" data-testid={dataTestId}>
            <SensitiveInfo
              backgroundColor={textColor === "white" ? "#fff" : "#5C5C5C"}
            />
          </Box>
        );
      }
      if (loading) {
        return <Skeleton data-testid={dataTestId} className="ds-loading" />;
      }
      return <Text className={className}>{value}</Text>;
    },
    [dataTestId, loading, sensitiveInfo, textColor]
  );

  return (
    <Box
      className={inspectClassName}
      data-component={dataComponent}
      data-testid={dataTestId}
    >
      {providerLabel && (
        <Box className="ds-provider">
          <Text>{providerLabel}</Text>
          {iconProvider}
          <FeedbackInfo.Web
            fill="#B0C2FF"
            onClick={onClickInfo}
            width={15}
            height={14}
          />
        </Box>
      )}
      <Box className="ds-header">
        <Box className="ds-header-flag">
          {iconFlag}
          <Text>{title}</Text>
        </Box>
        <Box className={"ds-box-progress"}>
          <ProgressBar
            barColor=""
            value={percentage}
            className={"ds-progress"}
          />
          <Text>{`${percentage}%`}</Text>
        </Box>
      </Box>
      <Box className="ds-box-amount">
        {renderSensitive(amount, "ds-amount")}
        {onClickSensitiveInfo && (
          <>
            {sensitiveInfo ? (
              <EyeOpen.Web
                fill={isTextColorWhite ? "#F5F5F5" : "#333"}
                width={22}
                height={16}
                data-testid="overview-content-sensitive-info-click"
                onClick={onClickSensitiveInfo}
              />
            ) : (
              <EyeClosed.Web
                fill={isTextColorWhite ? "#F5F5F5" : "#333"}
                width={22}
                height={22}
                data-testid="overview-content-sensitive-info-click"
                onClick={onClickSensitiveInfo}
              />
            )}
          </>
        )}
      </Box>
      <Box className="ds-diviser" />
      <Box className="ds-box-values">
        <Box className="ds-section-amount">
          <Text className="ds-label">{investedAmountLabel}</Text>
          {renderSensitive(investedAmount, "ds-value")}
        </Box>
        <Box className="ds-section-balance">
          <Text className="ds-label">{balanceLabel}</Text>
          {renderSensitive(balance, "ds-value")}
        </Box>
      </Box>
      {originValue && (
        <Box className="ds-convertion-value">
          <Text>{originValue}</Text>
          <Refresh.Web fill="#333" width={14} height={14} />
          {loading ? (
            <Skeleton className="ds-converted-skeleton" />
          ) : (
            <Text>{convertedValue}</Text>
          )}
        </Box>
      )}
    </Box>
  );
}
