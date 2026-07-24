import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IConversionOfValues } from "./types";
export * from "./types";

/**
 * ConversionOfValues
 * @example
 *   <ConversionOfValues
      iconLeft={<FlagSquareBr.Web />}
      countryLeft="BRL"
      coinLeft="Real"
      iconCenter={<ArrowRight.Web />}
      iconRight={<FlagSquareUs.Web />}
      countryRight="USD"
      coinRight="Dólar"
    />
 * @param iconLeft atributo do tipo string. Icone de flagSquare (BRL ou USD).
 * @param countryLeft atributo do tipo string para o país .
 * @param coinLeft atributo do tipo string que recebe a moeda do país.
 * @param iconCenter atributo do tipo string. Icone ArrowRightGreen.
 * @param iconRight atributo do tipo string. Icone de flagSquare (BRL ou USD).
 * @param countryRight atributo do tipo string para o país .
 * @param coinRight atributo do tipo string que recebe a moeda do país.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function ConversionOfValues({
  error = "",
  loading = false,
  className,
  dataComponent = "ConversionOfValues",
  iconCenter,
  iconLeft,
  iconRight,
  countryLeft,
  coinLeft,
  countryRight,
  coinRight,
  dataTestId,
  href = "",
}: IConversionOfValues) {
  const inspectClassName = classNames(
    "ConversionOfValues-Picpay",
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
            <Skeleton className="ds-skeleton" />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <Link
          href={href}
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          {Boolean(iconLeft) && <Box className="ds-icon-flag">{iconLeft}</Box>}

          <Box className="ds-container">
            <Text className="ds-label">{countryLeft}</Text>
            <Text className="ds-value">{coinLeft}</Text>
          </Box>
          {Boolean(iconCenter) && (
            <Box className="ds-icon-arrow">{iconCenter}</Box>
          )}
          {Boolean(iconRight) && (
            <Box className="ds-icon-flag">{iconRight}</Box>
          )}
          <Box className="ds-container">
            <Text className="ds-label">{countryRight}</Text>
            <Text className="ds-value">{coinRight}</Text>
          </Box>
        </Link>
      );
    },
    [
      coinLeft,
      coinRight,
      countryLeft,
      countryRight,
      dataComponent,
      dataTestId,
      href,
      iconCenter,
      iconLeft,
      iconRight,
      inspectClassName,
    ]
  );

  return renderContent(error, loading);
}
