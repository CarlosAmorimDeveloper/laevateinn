import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { OverviewContent } from "../OverviewContent/OverviewContent";
import "./styles.less";
import { IOverviewCard } from "./types";
export * from "./types";

/**
 * OverviewCard
 * @example
 *    <OverviewCard
          iconFlag={<FlagSquareBr.Web fill="#F5F5F5" width={22} height={16} />}
          title="Total carteira Brazuca "
          percentage={30}
          amount="R$ 15.084,74"
          investedAmountLabel="Valor investido"
          investedAmount="R$ 10.000,74"
          balanceLabel="Saldo em conta"
          balance="R$ 5.084,00"
          originValue="U$ 1.00"
          convertedValue="R$ 5,0991"
          sensitiveInfo={false}
          region="br"
          loading={false}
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
 * @param sensitiveInfo controla a exibição dos campos de valores.
 * @param region 'br | us'.
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */
export function OverviewCard({
  dataComponent = "OverviewCard",
  className,
  ...props
}: IOverviewCard) {
  const inspectClassName = classNames("OverviewCard-Picpay", className);
  return (
    <Box className={inspectClassName} data-component={dataComponent}>
      <OverviewContent textColor="black" {...props} />
    </Box>
  );
}
