import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Text } from "../../../src/components/primitives/Text";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { IBannerInvestment } from "./types";
export * from "./types";

/**
 * Box
 * @example
 *   <BannerInvestment
 *    title={"Vem investir na Bolsa Gringa!"}
 *    description={
 *      <Text style={{ color: "white" }}>
 *        Compre ações de marcas internacionais.
 *        <b> Abra sua conta e aproveite!</b>
 *      </Text>}
 *    us
      icon={ComeInvestUsd}
 *      />
 * @param children retorna o filho que será renderizado dentro da Box.
 * @returns retorna um JSX.Element.
 */

export function BannerInvestment({
  title,
  description,
  br,
  us,
  icon,
  dataTestId,
  dataComponent = "BannerInvestment",
  onClick,
  className,
  loading,
}: IBannerInvestment) {
  const inspectClassName = classNames(
    "BannerInvestment-Picpay",
    {
      br,
      us,
      loading,
    },
    className
  );

  if (loading) {
    return (
      <Box className={inspectClassName} data-testid={dataTestId}>
        <Skeleton className="ds-banner-loading" />
      </Box>
    );
  }

  return (
    <Box
      className={inspectClassName}
      data-component={dataComponent}
      data-testid={dataTestId}
      onClick={onClick}
    >
      <Box className="ds-labels">
        <Text className="ds-title">{title}</Text>
        <>{description}</>
      </Box>
      <Image src={icon} className="ds.icon" />
    </Box>
  );
}
