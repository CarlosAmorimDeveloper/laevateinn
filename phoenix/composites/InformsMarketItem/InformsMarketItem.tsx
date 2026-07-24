import { Share } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { ReactNode, useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IInformsMarketItem } from "./types";
export * from "./types";

/**
 * InformsMarketItem
 * @example
 * <InformsMarketItem
    day='18'
    month='abr'
    title='Comunicado ao Mercado'
    description='Realização da Assembleia Geral Ordinária'
    descripitionFontWeight={700}
    descripitionMarginBottom={24}
    calendarIcon={<CalendarOutline.Web width={16} height={16} />}
    onShareClick={() => {}}
    period='03/03/2022'
    periodUndefined='Horário indefinido'
    loading
    />
 * @param day atributo do tipo string.
 * @param month atributo do tipo string.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param descripitionFontWeight atributo do tipo number usado para aumentar o peso da fonte.
 * @param descripitionMarginBottom atributo do tipo number usado para aumentar a margin da fonte.
 * @param calendarIcon atributo do tipo ReactNode.
 * @param onShareClick atributo do tipo function para o botão de compartilhar.
 * @param period atributo do tipo string.
 * @param periodUndefined atributo do tipo string.
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function InformsMarketItem({
  loading = false,
  className,
  dataComponent = "InformsMarketItem",
  day,
  month,
  title,
  description,
  descripitionFontWeight,
  descripitionMarginBottom,
  calendarIcon,
  period,
  periodUndefined,
  onShareClick,
  dataTestId,
}: IInformsMarketItem) {
  const inspectClassName = classNames(
    "InformsMarketItem-Phoenix",
    { loading },
    className
  );

  const renderHeader = useCallback(
    (
      day: string | null | undefined,
      month: string | null | undefined,
      calendarIcon: ReactNode,
      title: string | null | undefined
    ) => {
      if (day && month) {
        return (
          <Box className="ds-section-date-content">
            {calendarIcon}
            <span className="ds-section-date-day">{day}</span>
            <Text className="ds-section-date-mounth">{month}</Text>
          </Box>
        );
      } else {
        return <Text className="ds-title">{title}</Text>;
      }
    },
    []
  );

  const renderFooter = useCallback(
    (
      period: string | null | undefined,
      periodUndefined: string | null | undefined
    ) => {
      if (period) {
        return <Text className="ds-time">{period}</Text>;
      } else {
        return <Text className="ds-time-undefined">{periodUndefined}</Text>;
      }
    },
    []
  );

  const renderComponent = useCallback(() => {
    if (loading) {
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          dataTestId={dataTestId}
        >
          <Skeleton className="ds-informs-market-item-skeleton" />
        </Box>
      );
    }
    return (
      <Box
        className={inspectClassName}
        data-component={dataComponent}
        dataTestId={dataTestId}
      >
        <Box className="ds-section-date-container">
          {renderHeader(day, month, calendarIcon, title)}
          {Boolean(onShareClick) && (
            <Share.Web
              width={16}
              height={16}
              fill="#65747A"
              onClick={onShareClick}
              data-testid="informs-market-item-click"
            />
          )}
        </Box>

        <Box className="ds-description-content">
          <Text
            className="ds-description"
            style={{
              fontWeight: descripitionFontWeight,
              marginBottom: descripitionMarginBottom,
            }}
          >
            {description}
          </Text>
          {renderFooter(period, periodUndefined)}
        </Box>
      </Box>
    );
  }, [
    loading,
    inspectClassName,
    dataComponent,
    renderHeader,
    day,
    month,
    calendarIcon,
    title,
    onShareClick,
    descripitionFontWeight,
    descripitionMarginBottom,
    description,
    renderFooter,
    period,
    periodUndefined,
    dataTestId,
  ]);

  return renderComponent();
}
