import React from "react";
import { Heart, MenuEdit } from "@laevateinn/temple/picpay";
import { HeartAlt } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text/Text";
import "./styles.less";
import { IFixedIncomeItemFavorite } from "./types";
export * from "./types";

/**
 * FixedIncomeItemFavorite
 * @example
 *   <FixedIncomeItemFavorite
      loading={false}
      isFavorite={false}
      error={""}
      onClick={() => alert("Click on component")}
      onEditClick={() => alert("Click on edit")}
      onHeartClick={() => alert("Click on heart")}
      title={"LCI Banco Original"}
      description={"Pagamento semestral"}
      tagData={["Prefixado jun/2032", "FGC"]}
     />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean.
 * @param isFavorite atributo do tipo boolean.
 * @param onClick atributo do tipo MouseEventHandler. Envolve todo o componente.
 * @param onEditClick atributo do tipo MouseEventHandler. Envolve o ícone de edição.
 * @param onHeartClick atributo do tipo MouseEventHandler. Envolve o ícone de coração.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param tagData atributo do tipo Array de string.
 * @returns retorna um JSX.Element.
 */

export function FixedIncomeItemFavorite({
  dataTestId,
  description,
  error = "",
  loading = false,
  tagData = [],
  title,
  onClick,
  onHeartClick,
  isFavorite,
  onEditClick,
  dataComponent = "FixedIncomeItemFavorite",
  className,
}: IFixedIncomeItemFavorite) {
  const inspectClassName = classNames(
    "FixedIncomeItemFavorite",
    { loading },
    className
  );

  const renderFavoriteIcon = useCallback(() => {
    if (isFavorite) {
      return (
        <HeartAlt.Web
          data-testid="fixed-income-item-favorite-heart-click"
          onClick={onHeartClick}
          width={20}
          height={18}
        />
      );
    } else {
      return (
        <Heart.Web
          data-testid="fixed-income-item-favorite-heart-click"
          onClick={onHeartClick}
          width={20}
          height={18}
        />
      );
    }
  }, [isFavorite, onHeartClick]);

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          className={inspectClassName}
          data-testid={dataTestId}
          data-component={dataComponent}
        >
          <Skeleton className="fixed-income-skeleton" />
        </Box>
      );
    }
    if (error) {
      return (
        <Text data-testid={dataTestId} data-component={dataComponent}>
          {error}
        </Text>
      );
    }
    return (
      <Box
        className={inspectClassName}
        data-testid={dataTestId}
        onClick={onClick}
        data-component={dataComponent}
      >
        <Box className="fixed-income-container">
          <Box className="fixed-tag-wrapper">
            {tagData !== null &&
              Boolean(tagData) &&
              tagData.map((item, index) => (
                <Box key={`${item} + ${index}`} className="fixed-tag-container">
                  <Text className="fixed-tag-name">{item}</Text>
                </Box>
              ))}
          </Box>
          <Box className="fixed-income-content">
            <Box className="fixed-income-heading-wrapper">
              {Boolean(title) && (
                <Text className="fixed-income-title">{title}</Text>
              )}
              {Boolean(description) && (
                <Text className="fixed-income-description">{description}</Text>
              )}
            </Box>
          </Box>
        </Box>
        <Box className="fixed-income-icon-wrapper">
          {renderFavoriteIcon()}
          <MenuEdit.Web fill="#898989" onClick={onEditClick} />
        </Box>
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    description,
    error,
    inspectClassName,
    loading,
    onClick,
    onEditClick,
    renderFavoriteIcon,
    tagData,
    title,
  ]);

  return renderContent();
}
