import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IAboutCompanyItem } from "./types";
export * from "./types";

/**
 * AboutCompanyItem
 * @example
 *   <AboutCompanyItem
      description= "(28 de junho de 2022)",
      error= "",
      label= "Caio Mário Paes de Andrade",
      iconAbout={<UserCircle.Web width={20} height={20} fill="#717171" />}
      loading= false,
      title= "CEO",
      />

 * @param description atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param iconAbout atributo do tipo JSX.Element, icone.
 * @param label atributo do tipo string.
 * @param loading atributo do tipo boolean
 * @param title atributo do tipo string.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function AboutCompanyItem({
  className,
  dataComponent = "AboutCompanyItem",
  description,
  error = "",
  iconAbout,
  label,
  loading = false,
  title,
  dataTestId,
  ...props
}: IAboutCompanyItem) {
  const inspectClassName = classNames(
    "AboutCompanyItem-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box className={inspectClassName} data-testid={dataTestId}>
          <Box className="ds-skeleton-container">
            <Skeleton className="ds-skeleton-icon" />
            <Box className="ds-skeleton-description">
              <Skeleton className="ds-skeleton-title" />
              <Skeleton className="ds-skeleton-label" />
            </Box>
          </Box>
        </Box>
      );
    }
    if (Boolean(error)) {
      return <Text data-testid={dataTestId}>{error}</Text>;
    }
    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
        {...props}
      >
        <Box className="ds-container">
          <Box className="ds-icon-about">{iconAbout}</Box>
          <Box className="ds-box-description">
            <Text className="ds-title">{title}</Text>
            <Text className="ds-label">{label}</Text>
            <Text className="ds-description">{description}</Text>
          </Box>
        </Box>
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    description,
    error,
    iconAbout,
    inspectClassName,
    label,
    loading,
    props,
    title,
  ]);
  return renderContent();
}
