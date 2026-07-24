import { CurrencyBr, CurrencyUs, Info } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IDividendsCard } from "./types";
export * from "./types";

/**
 * DividendsCard
 * @example
 *   <DividendsCard
        error= ""
        iconCurrency= "br"
        iconInfo= {true}
        label= "Até agora você já recebeu="
        loading= {false}
        onClickInformation={() => {}}
        onClickSeeMore={() => {}}
        seeMoreLabel= "Ver mais"
        tickerDatePrimary= "22/02/22"
        tickerDateSecundary= "15/06/22"
        tickerDateTertiary= "09/08/22"
        tickerNamePrimary= "R$ 36,04"
        tickerNameSecundary= "R$ 28,98"
        tickerNameTertiary= "R$ 14,53"
        title= "Próximos pagamentos"
        titleTicker= "Datas previstas"
        value= "1.549,16"
    />
 * @param error atributo do tipo string.
 * @param iconCurrency atributo do tipo select.
 * @param iconInfo atributo do tipo boolean.
 * @param label atributo do tipo string.
 * @param loading atributo do tipo boolean
 * @param onPressInformation atributo do tipo function.
 * @param onPressSeeMore atributo do tipo function.
 * @param seeMoreLabel atributo do tipo string.
 * @param tickerDatePrimary atributo do tipo string.
 * @param tickerDateSecundary atributo do tipo string.
 * @param tickerDateTertiary atributo do tipo string.
 * @param tickerNamePrimary atributo do tipo string.
 * @param tickerNameSecundary atributo do tipo string.
 * @param tickerNameTertiary atributo do tipo string.
 * @param title atributo do tipo string.
 * @param titleTicker atributo do tipo string.
 * @param value atributo do tipo string.
 * @returns retorna um JSX.Element.
 *
 */

export function DividendsCard({
  className,
  dataComponent = "DividendsCard",
  error = "",
  hrefInformation = "",
  hrefSeeMore = "",
  iconCurrency = "br",
  iconInfo = true,
  label,
  loading = false,
  onClickInformation,
  onClickSeeMore,
  seeMoreLabel = "",
  tickerDatePrimary = "",
  tickerDateSecundary = "",
  tickerDateTertiary = "",
  tickerNamePrimary = "",
  tickerNameSecundary = "",
  tickerNameTertiary = "",
  title,
  titleTicker,
  value,
  dataTestId,
}: IDividendsCard) {
  const inspectClassName = classNames(
    "DividendsCard-Phoenix",
    { loading },
    className
  );

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            dataTestId={dataTestId}
          >
            <Skeleton className="ds-skeleton-header" />
            <Skeleton className="ds-skeleton" />
            <Skeleton className="ds-skeleton" />
            <Skeleton className="ds-skeleton" />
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
          <Box className="ds-header">
            <Text className="ds-title">{title}</Text>
            {iconInfo === true ? (
              <Link
                href={hrefInformation}
                onClick={onClickInformation}
                dataTestId="dividends-card-information-click"
              >
                <Info.Web className="ds-icon-info" fill="#000000" />
              </Link>
            ) : (
              <Box className="ds-box-empty" />
            )}
          </Box>

          <Box className="ds-box-description">
            {label && <Text className="ds-label">{label}</Text>}
            {iconCurrency && (
              <Box className="ds-box-value">
                {iconCurrency === "br" ? (
                  <CurrencyBr.Web className="ds-icon-currency" fill="#000000" />
                ) : (
                  <CurrencyUs.Web className="ds-icon-currency" fill="#000000" />
                )}
                <Text className="ds-value">{value}</Text>
              </Box>
            )}
          </Box>
          <Box className="ds-box-data">
            {titleTicker && (
              <Text className="ds-label-data">{titleTicker}</Text>
            )}
          </Box>
          <Box className="ds-footer-data">
            {tickerDatePrimary && (
              <Text className="ds-ticker-date">{tickerDatePrimary}</Text>
            )}
            {tickerNamePrimary && (
              <Text className="ds-ticker-name">{tickerNamePrimary}</Text>
            )}
          </Box>

          <Box className="ds-footer-data">
            {tickerDateSecundary && (
              <Text className="ds-ticker-date">{tickerDateSecundary}</Text>
            )}
            {tickerNameSecundary && (
              <Text className="ds-ticker-name">{tickerNameSecundary}</Text>
            )}
          </Box>

          <Box className="ds-footer-data">
            {tickerDateTertiary && (
              <Text className="ds-ticker-date">{tickerDateTertiary}</Text>
            )}
            {tickerNameTertiary && (
              <Text className="ds-ticker-name">{tickerNameTertiary}</Text>
            )}
          </Box>
          <Link
            href={hrefSeeMore}
            onClick={onClickSeeMore}
            dataTestId="dividends-card-see-more-click"
          >
            {seeMoreLabel && (
              <Text className="ds-title-right">{seeMoreLabel}</Text>
            )}
          </Link>
        </Box>
      );
    },
    [
      inspectClassName,
      dataComponent,
      dataTestId,
      title,
      iconInfo,
      hrefInformation,
      onClickInformation,
      label,
      iconCurrency,
      value,
      titleTicker,
      tickerDatePrimary,
      tickerNamePrimary,
      tickerDateSecundary,
      tickerNameSecundary,
      tickerDateTertiary,
      tickerNameTertiary,
      hrefSeeMore,
      onClickSeeMore,
      seeMoreLabel,
    ]
  );

  return renderContent(error, loading);
}
