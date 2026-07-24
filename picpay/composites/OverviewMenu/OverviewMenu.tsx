import { ChevronLeft } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import { motion, useDragControls } from "framer-motion";
import React, { useCallback, useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { OverviewContent } from "../OverviewContent/OverviewContent";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
import { IOverviewMenu } from "./types";
export * from "./types";

/**
 * OverviewMenu
 * @example
 *    <OverviewMenu
          title="Total carteira Brazuca "
          percentage={30}
          amount="R$ 15.084,74"
          investedAmountLabel="Valor investido"
          investedAmount="R$ 10.000,74"
          balanceLabel="Saldo em conta"
          balance="R$ 5.084,00"
          onClickSensitiveInfo={() => {}}
          sensitiveInfo={false}
          providerLabel="Plataforma"
          region="br"
          balanceAvailableLabel="Saldo disponível:"
          balanceAvailable="R$ 2.965,00"
          balanceAvailableDate="Hoje"
          nextReleasesLabel="Próximos lançamentos:"
          nextReleases="R$ 85,00"
          nextReleasesDate="Hoje"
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
 * @param onClickSensitiveInfo onPress para o clique do icone "olho".
 * @param sensitiveInfo controla a exibição dos campos de valores.
 * @param providerLabel passando este campo, será mostrado o label para informação de plataforma parceira
 * @param iconProvider icone da plataforma parceira.
 * @param region 'br | us'.
 * @param balanceAvailableIcon icone para saldo disponivel.
 * @param balanceAvailableLabel atributo do tipo string.
 * @param balanceAvailable saldo disponivel.
 * @param balanceAvailableDate atributo do tipo string.
 * @param nextReleasesIcon icone próximos lançamentos.
 * @param nextReleasesLabel atributo do tipo string.
 * @param nextReleases valor de próximos lançamentos.
 * @param nextReleasesDate atributo do tipo string.
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */
export function OverviewMenu({
  className,
  region,
  providerLabel,
  balanceAvailableIcon,
  balanceAvailableLabel,
  balanceAvailable,
  balanceAvailableDate,
  nextReleasesIcon,
  nextReleasesLabel,
  nextReleases,
  nextReleasesDate,
  sensitiveInfo,
  loading,
  dataTestId,
  ...props
}: IOverviewMenu) {
  const inspectClassName = classNames("OverviewMenu-Picpay", region, className);
  const [isOpen, setIsOpen] = useState(false);
  const controls = useDragControls();
  const renderHiddenValues = useCallback(
    (value?: string) => {
      if (sensitiveInfo) {
        return (
          <SensitiveInfo
            data-testid={dataTestId}
            className="ds-sensitive-values"
            backgroundColor="#fff"
          />
        );
      }
      if (loading) {
        return <Skeleton data-testid={dataTestId} className="ds-loading" />;
      }
      return <Text className="ds-value">{value}</Text>;
    },
    [loading, sensitiveInfo, dataTestId]
  );

  return (
    <Box className={inspectClassName}>
      <OverviewContent
        region={region}
        textColor="white"
        providerLabel={region === "us" ? providerLabel : ""}
        sensitiveInfo={sensitiveInfo}
        loading={loading}
        {...props}
      />

      <motion.div
        onClick={() => setIsOpen(!isOpen)}
        className="ds-drag-container"
        drag="y"
        dragControls={controls}
        dragConstraints={{
          top: 0,
          bottom: 5,
        }}
        onDragEnd={(event, info) => {
          if (info.offset.y > 25 && !isOpen) {
            setIsOpen(true);
          }
        }}
        onDragStart={(event, info) => {
          if (info.offset.y < 0 && isOpen) {
            setIsOpen(false);
          }
        }}
        dragElastic={0.1}
        dragMomentum={true}
      >
        <motion.div className="ds-icon-circle-pointer">
          <motion.div
            animate={{
              rotate: isOpen ? "90deg" : "270deg",
              transition: { duration: 0.3 },
            }}
          >
            <ChevronLeft.Web fill="#FFF" width={8} height={14} />
          </motion.div>
        </motion.div>
      </motion.div>
      <motion.div
        className="ds-drag-container"
        animate={isOpen ? "open" : "closed"}
        variants={{
          open: {
            opacity: 1,
            height: 124,
            paddingTop: 20,
            transition: { delay: 0.3, duration: 0.3 },
          },
          closed: {
            opacity: 0,
            height: 44,
            paddingTop: 0,
            transition: { delay: 0.3, duration: 0.3 },
          },
        }}
        dragElastic={0.1}
        dragMomentum={true}
      >
        <Box className="ds-box-drag-open">
          <Box className="ds-labels">
            {balanceAvailableIcon}
            <Text className="ds-text-drag-open">{balanceAvailableLabel}</Text>
            {renderHiddenValues(balanceAvailable)}
          </Box>
          <Text className="ds-date">{balanceAvailableDate}</Text>
        </Box>
        <Box className="ds-diviser" />
        <Box className="ds-box-drag-open">
          <Box className="ds-labels">
            {nextReleasesIcon}
            <Text className="ds-text-drag-open">{nextReleasesLabel}</Text>
            {renderHiddenValues(nextReleases)}
          </Box>
          <Text className="ds-date">{nextReleasesDate}</Text>
        </Box>
      </motion.div>
    </Box>
  );
}
