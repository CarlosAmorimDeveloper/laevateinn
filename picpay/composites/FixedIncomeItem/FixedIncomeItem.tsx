import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { FixedIncomeItemProps } from "../../../types/FixedIncomeItem";
import "./styles.less";
import { Text } from "../../../src/components/primitives/Text";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { FeedbackInfo } from "@laevateinn/temple/picpay";

/**
 * FixedIncomeItem
 * @example
 * <FixedIncomeItem
    tabButtons={["Prefixado jun/2032", "FGC", "Fitch - AAA"]}
    title="CDB Banco Original"
    description="Pagamento semestral"
    subDescription="Em aberto"
    subDescriptionColor="#486DE8"
    subDescriptionSize={12}
    minimumValueTitle="Valor mínimo"
    minimumValue="R$ 2.655,31"
    profitabilityTitle="Rentabilidade ao ano"
    profitabilityPercentage="IPCA + 50,95%"
  />
 * @param tabButtons atributo do tipo array de string.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param subDescription atributo do tipo string.
 * @param subDescriptionColor atributo do tipo string.
 * @param subDescriptionSize atributo do tipo string.
 * @param minimumValueTitle atributo do tipo string.
 * @param minimumValue atributo do tipo string.
 * @param profitabilityTitle atributo do tipo string.
 * @param profitabilityPercentage atributo do tipo string.
 * @param onClickCard atributo do tipo MouseEventHandler.
 * @param onClickInfo atributo do tipo MouseEventHandler.
 * @param loading atributo do tipo boolean.
 * @param error atributo do tipo string.
 * @param dataTestId atributo do tipo string.
 * @returns
*/

export function FixedIncomeItem({
  className,
  dataComponent = "FixedIncomeItem",
  tabButtons = ["Prefixado jun/2032", "FGC", "Fitch - AAA"],
  title,
  description,
  subDescription,
  subDescriptionColor,
  subDescriptionSize,
  minimumValueTitle,
  minimumValue,
  profitabilityTitle,
  profitabilityPercentage,
  loading,
  error,
  onClickCard,
  onClickInfo,
  dataTestId,
}: FixedIncomeItemProps) {
  const inspectClassName = classNames(
    "FixedIncomeItem-Picpay",
    { loading },
    className
  );

  const lineHeight = subDescriptionSize === 12 ? 16 : 18;

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box className={inspectClassName} data-testid={dataTestId}>
          <Box className="ds-filter-buttons">
            <Skeleton width={174} height={24} borderRadius={4} />
          </Box>
          <Skeleton width={231} height={42} borderRadius={4} />

          <Box className="ds-values-container" style={{ border: "none" }}>
            <Box className="ds-minimum-value">
              <Skeleton width={125} height={48} />
            </Box>

            <Box className="ds-profitability-year">
              <Skeleton width={130} height={48} />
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
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
        onClick={onClickCard}
      >
        <Box className="ds-filter-buttons">
          {Boolean(tabButtons) &&
            tabButtons.map((item, index) => (
              <Text key={`${item} + ${index}`} className="ds-buttons">
                {item}
              </Text>
            ))}
        </Box>
        <Text className="ds-title">{title}</Text>
        <Text className="ds-description">
          {Boolean(description) && description}
        </Text>
        <Text
          className="ds-sub-description"
          style={{
            color: subDescriptionColor,
            fontSize: subDescriptionSize,
            lineHeight: `${lineHeight}px`,
          }}
        >
          {Boolean(subDescription) && subDescription}
        </Text>
        {Boolean(onClickInfo) && (
          <FeedbackInfo.Web
            fill="#486DE8"
            width={24}
            height={24}
            onClick={onClickInfo}
            className="ds-info-icon"
          />
        )}

        <Box className="ds-values-container">
          <Box className="ds-minimum-value">
            <Text className="ds-minimum-value-title">{minimumValueTitle}</Text>
            <Text className="ds-minimum-value-value">{minimumValue}</Text>
          </Box>

          <Box className="ds-profitability-year">
            <Text className="ds-profitability-year-title">
              {profitabilityTitle}
            </Text>
            <Text className="ds-profitability-year-percentage">
              {profitabilityPercentage}
            </Text>
          </Box>
        </Box>
      </Box>
    );
  }, [
    loading,
    error,
    dataComponent,
    inspectClassName,
    dataTestId,
    onClickCard,
    tabButtons,
    title,
    description,
    subDescriptionColor,
    subDescriptionSize,
    lineHeight,
    subDescription,
    onClickInfo,
    minimumValueTitle,
    minimumValue,
    profitabilityTitle,
    profitabilityPercentage,
  ]);
  return renderContent();
}
