import { Info } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IInformCard } from "./types";
export * from "./types";

/**
 * InformCard
 * @example
 *   <InformCard
        activeDescription="Ativos brazucas"
        activeInfo={() => {}}
        activePress={() => {}}
        activeValue="12"
        error=""
        iconInfo={true}
        loading={false}
        orderDescription="Ordens em aberto"
        orderPress={() => {}}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={() => {}}
        saleOffValue="R$ 0,00"
        title="Atividades"
        titleRight="Ver"
    />
 * @param title atributo do tipo string.
 * @param iconInfo atributo do tipo boolean.
 * @param activeDescription atributo do tipo string para a descrição do ativo
 * @param activePress atributo tipo function.
 * @param activeValue atributo do tipo string para o valor do ativo
 * @param orderDescription atributo do tipo string para a descrição da ordem
 * @param orderPress atributo tipo function.
 * @param orderValue atributo do tipo string para o valor da ordem
 * @param saleOffDescription atributo do tipo string para a descrição da liquidação
 * @param saleOffPress atributo tipo function.
 * @param saleOffValue atributo do tipo string para o valor da liquidação
 * @param titleRight atributo do tipo string.
 * @param activeInfo atributo do tipo function.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 *
 */

export function InformCard({
  error = "",
  loading = false,
  className,
  dataComponent = "InformCard",
  title,
  iconInfo,
  activeDescription,
  activePress,
  activeValue,
  hrefActive = "",
  orderDescription,
  orderPress,
  orderValue,
  hrefOrder = "",
  saleOffDescription,
  saleOffPress,
  saleOffValue,
  hrefSaleOff = "",
  titleRight,
  activeInfo,
  hrefInfo = "",
  dataTestId,
}: IInformCard) {
  const inspectClassName = classNames(
    "InformCard-Phoenix",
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
            {title && <Text className="ds-title">{title}</Text>}
            {iconInfo && (
              <Link
                href={hrefInfo}
                onClick={activeInfo}
                dataTestId="inform-card-active-info-click"
              >
                <Info.Web fill="#000000" className="ds-icon-info" />
              </Link>
            )}
          </Box>
          {activeDescription && (
            <Text className="ds-label">{activeDescription}</Text>
          )}
          <Box className="ds-box-description">
            {activeValue && <Text className="ds-value">{activeValue}</Text>}
            {titleRight && activePress && (
              <Link
                href={hrefActive}
                onClick={activePress}
                dataTestId="inform-card-active-value-click"
              >
                <Text className="ds-title-right">{titleRight}</Text>
              </Link>
            )}
          </Box>

          {orderDescription && (
            <Text className="ds-label">{orderDescription}</Text>
          )}
          <Box className="ds-box-description">
            {orderValue && <Text className="ds-value">{orderValue}</Text>}
            {titleRight && orderPress && (
              <Link
                href={hrefOrder}
                onClick={orderPress}
                dataTestId="inform-card-order-click"
              >
                <Text className="ds-title-right">{titleRight}</Text>
              </Link>
            )}
          </Box>

          {saleOffDescription && (
            <Text className="ds-label">{saleOffDescription}</Text>
          )}
          <Box className="ds-box-description">
            {saleOffValue && <Text className="ds-value">{saleOffValue}</Text>}
            {titleRight && saleOffPress && (
              <Link
                href={hrefSaleOff}
                onClick={saleOffPress}
                dataTestId="inform-card-safe-off-click"
              >
                <Text className="ds-title-right">{titleRight}</Text>
              </Link>
            )}
          </Box>
        </Box>
      );
    },
    [
      inspectClassName,
      dataComponent,
      dataTestId,
      title,
      iconInfo,
      hrefInfo,
      activeInfo,
      activeDescription,
      activeValue,
      titleRight,
      activePress,
      hrefActive,
      orderDescription,
      orderValue,
      orderPress,
      hrefOrder,
      saleOffDescription,
      saleOffValue,
      saleOffPress,
      hrefSaleOff,
    ]
  );

  return renderContent(error, loading);
}
