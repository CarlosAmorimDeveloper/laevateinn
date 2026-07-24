import { PointerDown } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import { motion } from "framer-motion";
import { useCallback, useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import { SensitiveInfo } from "../SensitiveInfo";
import { TextPercentVariation } from "../TextPercentVariation";
import "./styles.less";
import { IMyActiveListItem } from "./types";
export * from "./types";

/**
 * MyActiveListItem
 * @example
 *   <MyActiveListItem
        ammount="100"
        ammountLabel="Ações"
        averagePrice = 'R$ 26,00'
        averagePriceLabel = 'Preço médio'
        company="Gol Linhas Aéreas"
        image=""
        investmentValue="R$2.600,02"
        investmentValueLabel="Valor investido"
        onClickExpandable = {() => {}}
        percentual="8,9"
        priceVariation="R$ 0,20"
        profitabilityLabel = 'Rentabilidade'
        ticker="GOLL3"
        tickerLabel = 'Preço atual'
        tickerValue="R$ 26,02"
        sensitiveInfo
    />
 * @param sensitiveInfo atributo para esconder os valores.
 * @param ammount atributo tipo string para a quantidade.
 * @param ammountLabel atributo tipo string para label.
 * @param averagePrice atributo tipo string para preço médio.
 * @param averagePriceLabel atributo tipo string para label.
 * @param company atributo tipo string.
 * @param image atributo tipo string para o logo.
 * @param investmentValue atributo tipo string para o total.
 * @param investmentValueLabel atributo tipo string para label.
 * @param loading atributo do tipo boolean.
 * @param onClick atributo tipo function para o onClick do card.
 * @param onClickExpandable atributo tipo function para o onClick do expandle.
 * @param percentual atributo tipo string para o % variavel.
 * @param priceVariation atributo tipo string para o preço variavel.
 * @param profitabilityLabel atributo tipo string para label.
 * @param ticker atributo tipo string.
 * @param tickerLabel atributo tipo string para label.
 * @param tickerValue atributo tipo string para o preço atual.
 * @returns retorna um JSX.Element.
 */
export function MyActiveListItem({
  activePercentual = "",
  activePriceVariation = "",
  activeProfitabilityLabel,
  ammount = "",
  ammountLabel,
  className,
  company,
  dataComponent = "MyActiveListItem",
  image = "",
  investmentValue = "",
  investmentValueLabel,
  loading = false,
  loadingProps,
  loadingSubscription = false,
  href,
  onClickExpandable,
  percentual,
  priceVariation = "",
  profitabilityDescriptionLabel = "",
  profitabilityLabel = "",
  sensitiveInfo,
  ticker,
  tickerLabel = "",
  tickerValue = "",
  averagePrice,
  averagePriceLabel,
  dataTestId,
}: IMyActiveListItem) {
  const inspectClassName = classNames("MyActiveListItem-Phoenix", className);
  const inspectTagClassName = classNames("ds-ticker");
  const VariationColor = percentual[0] === "-";
  const VariationActiveColor = activePercentual[0] === "-";
  const [isOpen, setIsOpen] = useState(false);

  const renderLoading = useCallback(
    () => (
      <Box data-component={dataComponent}>
        <Skeleton {...loadingProps} className="ds-label-skeleton" />
        <Skeleton {...loadingProps} className="ds-label-skeleton" />
      </Box>
    ),
    [dataComponent, loadingProps]
  );

  const renderHeaderLoading = useCallback(
    () => (
      <Box data-component={dataComponent} className="ds-box-skeleton">
        <Skeleton {...loadingProps} className="ds-lazy-skeleton" />
        <Box>
          <Skeleton {...loadingProps} className="ds-label-skeleton" />
          <Skeleton {...loadingProps} className="ds-label-skeleton" />
        </Box>
      </Box>
    ),
    [dataComponent, loadingProps]
  );

  const renderValues = useCallback(
    (className?: string, label?: string | null, value?: string | null) => {
      if (loading) {
        return (
          <Box className={className} dataTestId={dataTestId}>
            <Text className="ds-label">{label}</Text>
            <Skeleton {...loadingProps} className="ds-values-skeleton" />
          </Box>
        );
      }
      if (sensitiveInfo) {
        return (
          <Box className={className}>
            <Text className="ds-label">{label}</Text>
            <SensitiveInfo maxWidth={50} height={2} />
          </Box>
        );
      }

      return (
        <Box className={className}>
          <Text className="ds-label">{label}</Text>
          <Box className="ds-box-value">
            <Text className="ds-value">{value}</Text>
          </Box>
        </Box>
      );
    },
    [dataTestId, loading, loadingProps, sensitiveInfo]
  );

  const renderProfitability = useCallback(
    (
      percent: string,
      className?: string,
      label?: string | null,
      loadingSubscription?: boolean,
      sensitiveInfo?: boolean,
      value?: string | null,
      variationColor?: boolean,
      subtitle?: string | null
    ) => {
      if (label) {
        return (
          <Box className={className}>
            <Box className="ds-props-labels">
              <Text className="ds-label">{label}</Text>
              <Text className="ds-sublabel">{subtitle}</Text>
            </Box>
            {loadingSubscription ? (
              <Skeleton
                className="ds-subscription-skeleton"
                dataTestId={dataTestId}
              />
            ) : (
              <Box className="ds-variation">
                {sensitiveInfo ? (
                  <Box className="ds-sensitive-info">
                    <SensitiveInfo
                      height={2}
                      className="ds-sensitive-info-amount"
                      backgroundColor={variationColor ? "#e62320" : "#238662"}
                    />
                  </Box>
                ) : (
                  <>
                    <TextPercentVariation
                      className="ds-percentage"
                      percentageDayVariation={percent}
                      hasLeftIcon={false}
                    />
                    <Text
                      className={variationColor ? "ds-negative" : "ds-positive"}
                    >{`(${value})`}</Text>
                  </>
                )}
              </Box>
            )}
          </Box>
        );
      }
    },
    [dataTestId]
  );

  return (
    <Box className={inspectClassName} dataTestId={dataTestId}>
      <Box className="ds-header">
        {loading ? (
          renderHeaderLoading()
        ) : (
          <Link className="ds-header-ticker" href={href}>
            <ImageTicker
              src={image}
              tickerFallback={ticker}
              className="ds-image-ticker"
              height={35}
              width={35}
            />
            <Box className="ds-header-company">
              <Text className="ds-company-name">{company}</Text>
              <Text className={inspectTagClassName}>{ticker}</Text>
            </Box>
          </Link>
        )}

        <Box className="ds-header-section">
          <Box className="ds-header-ammount">
            {loading ? (
              renderLoading()
            ) : (
              <>
                <Text className="ds-ammount-label">{ammountLabel}</Text>
                <Text className="ds-ammount">
                  {sensitiveInfo ? (
                    <SensitiveInfo
                      className="ds-sensitive-info-amount"
                      height={2}
                    />
                  ) : (
                    ammount
                  )}
                </Text>
              </>
            )}
          </Box>

          {onClickExpandable ? (
            <motion.div
              animate={{
                rotate: isOpen ? "180deg" : "0",
                transition: {
                  type: "spring",
                  bounce: 0,
                },
              }}
              onClick={(e) => {
                setIsOpen(!isOpen);
                onClickExpandable(e);
              }}
              data-testid="my-active-list-item-click"
              className="ds-onclick-icon"
            >
              <PointerDown.Web
                width={10}
                height={10}
                fill="#000"
                onClick={() => setIsOpen(!isOpen)}
              />
            </motion.div>
          ) : (
            <Box className="ds-box-icon" />
          )}
        </Box>
      </Box>
      <Box className="ds-body-line">
        {renderProfitability(
          activePercentual,
          "ds-line-value ds-variation-border-top",
          activeProfitabilityLabel,
          loadingSubscription,
          sensitiveInfo,
          activePriceVariation,
          VariationActiveColor
        )}
        {renderProfitability(
          percentual,
          "ds-line-value",
          profitabilityLabel,
          loadingSubscription,
          sensitiveInfo,
          priceVariation,
          VariationColor,
          profitabilityDescriptionLabel
        )}

        {renderValues(
          isOpen ? "ds-line-value" : "ds-variation-border-bottom ds-line-value",
          tickerLabel,
          tickerValue
        )}
        <motion.div
          animate={isOpen ? "open" : "closed"}
          variants={{
            open: {
              y: 0,
              opacity: 1,
              height: "auto",
              transition: { duration: 0.2 },
            },
            closed: {
              y: -30,
              opacity: 0,
              transition: { duration: 0.2 },
              height: 0,
            },
          }}
        >
          {renderValues("ds-line-value", averagePriceLabel, averagePrice)}
          {renderValues(
            "ds-variation-border-bottom ds-line-value",
            investmentValueLabel,
            investmentValue
          )}
        </motion.div>
      </Box>
    </Box>
  );
}
