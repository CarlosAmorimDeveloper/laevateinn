import { FeedbackError } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IFeedbackComponent } from "./types";
export * from "./types";

/**
 * FeedbackComponent
 * @example
 *   <FeedbackComponent
        icon= {FeedbackError}
        width= {176}
        height= {143}
        title= {'Opa! Essa experiência ainda não está disponível'}
        subtitle= {'O investimento pela Liga Invest está sendo liberado aos poucos para a nossa base. Vamos te avisar assim que estiver disponível pra você.'}
        error= {'error'}
        loading={false}
    />
 * @param icon atributo do tipo string. Icone.
 * @param width atributo do tipo string. Valor da largura do icone.
 * @param height atributo do tipo string. Valor da altura do icone.
 * @param title atributo do tipo string.
 * @param subtitle atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function FeedbackComponent({
  error = "",
  loading = false,
  className,
  dataComponent = "FeedbackComponent",
  icon = FeedbackError,
  width,
  height,
  title,
  subtitle,
  dataTestId,
}: IFeedbackComponent) {
  const inspectClassName = classNames(
    "FeedbackComponent-Picpay",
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
            <Skeleton className="ds-skeleton-icon" />
            <Skeleton className="ds-skeleton-title" />
            <Skeleton className="ds-skeleton-subtitle" />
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
          <Image src={icon} width={width} height={height} />
          <Text className="ds-title">{title}</Text>
          <Text className="ds-subtitle">{subtitle}</Text>
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      height,
      icon,
      inspectClassName,
      subtitle,
      title,
      width,
    ]
  );

  return renderContent(error, loading);
}
