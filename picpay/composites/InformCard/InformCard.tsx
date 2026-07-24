import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IInformCard } from "./types";
export * from "./types";

/**
 * InformCard
 * @example
 *   <InformCard
        title="Atividades"
        iconInfo={<FeedbackInfo.Web fill="#486DE8" width={20} height={20} />}
        activeDescription="Ativos brazucas"
        activePress={()=>{}}
        activeValue="12"
        orderDescription="Ordens em aberto"
        orderPress={()=>{}}
        orderValue="3"
        saleOffDescription="Lançamento futuros"
        saleOffPress={()=>{}}
        saleOffValue="R$ 0,00"
        iconArrow={<ArrowRight.Web fill="#333333" width={14} height={14} />}
        error=""
        loading={"false"}
    />
 * @param title atributo do tipo string.
 * @param iconInfo atributo do tipo string ou JSX.Element.
 * @param activeDescription atributo do tipo string para a descrição do ativo
 * @param activePress atributo tipo function.
 * @param activeValue atributo do tipo string para o valor do ativo
 * @param orderDescription atributo do tipo string para a descrição da ordem
 * @param orderPress atributo tipo function.
 * @param orderValue atributo do tipo string para o valor da ordem
 * @param saleOffDescription atributo do tipo string para a descrição da liquidação
 * @param saleOffPress atributo tipo function.
 * @param saleOffValue atributo do tipo string para o valor da liquidação
 * @param iconArrow atributo do tipo string ou JSX.Element.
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
  orderDescription,
  orderPress,
  orderValue,
  saleOffDescription,
  saleOffPress,
  saleOffValue,
  iconArrow,
  hrefActive = "",
  hrefOrder = "",
  hrefSaleOff = "",
  dataTestId,
}: IInformCard) {
  const inspectClassName = classNames(
    "InformCard-Picpay",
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
            data-testid={dataTestId}
          >
            <Skeleton className="ds-skeleton-header" />
            <Skeleton className="ds-skeleton" />
            <Skeleton className="ds-skeleton" />
            <Skeleton className="ds-skeleton" />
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
          <Box className="ds-header">
            {title && <Text className="ds-title">{title}</Text>}
            {iconInfo && <Box className="ds-icon-info">{iconInfo}</Box>}
          </Box>
          {activeDescription && (
            <Text className="ds-label">{activeDescription}</Text>
          )}
          <Box className="ds-box-description">
            {activeValue && <Text className="ds-value">{activeValue}</Text>}
            {iconArrow && activePress && (
              <Link
                href={hrefActive}
                onClick={activePress}
                data-testid="inform-card-active-press"
              >
                <Box className="ds-icon-arrow" onClick={activePress}>
                  {iconArrow}
                </Box>
              </Link>
            )}
          </Box>

          <Box className="ds-line" />
          {orderDescription && (
            <Text className="ds-label">{orderDescription}</Text>
          )}
          <Box className="ds-box-description">
            {orderValue && <Text className="ds-value">{orderValue}</Text>}
            {iconArrow && orderPress && (
              <Link
                href={hrefOrder}
                onClick={orderPress}
                data-testid="inform-card-order-press"
              >
                <Box className="ds-icon-arrow" onClick={orderPress}>
                  {iconArrow}
                </Box>
              </Link>
            )}
          </Box>

          <Box className="ds-line" />
          {saleOffDescription && (
            <Text className="ds-label">{saleOffDescription}</Text>
          )}
          <Box className="ds-box-description">
            {saleOffValue && <Text className="ds-value">{saleOffValue}</Text>}
            {iconArrow && saleOffPress && (
              <Link
                href={hrefSaleOff}
                onClick={saleOffPress}
                data-testid="inform-card-sale-off-press"
              >
                <Box className="ds-icon-arrow" onClick={saleOffPress}>
                  {iconArrow}
                </Box>
              </Link>
            )}
          </Box>
        </Box>
      );
    },
    [
      activeDescription,
      activePress,
      activeValue,
      dataComponent,
      dataTestId,
      hrefActive,
      hrefOrder,
      hrefSaleOff,
      iconArrow,
      iconInfo,
      inspectClassName,
      orderDescription,
      orderPress,
      orderValue,
      saleOffDescription,
      saleOffPress,
      saleOffValue,
      title,
    ]
  );

  return renderContent(error, loading);
}
