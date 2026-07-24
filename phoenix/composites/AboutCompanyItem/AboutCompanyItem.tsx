import React from 'react';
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
 * <AboutCompanyItem
    title="Administrador"
    label="Roberto Funari"
    description="(01/01/2019-)"
    iconAbout={<Person.Web width={20} height={20} fill="#00cc00" />}
    loading
  />
 * @param title atributo do tipo string para o titulo.
 * @param label atributo do tipo string para a descrição.
 * @param description atributo do tipo string para a subdescrição.
 * @param iconAbout atributo do tipo ReactNode para o icone.
 * @param loading atributo do tipo boolean.
 * @returns retorna um JSX.Element
*/

export function AboutCompanyItem({
  loading = false,
  className,
  dataComponent = "AboutCompanyItem",
  title,
  label,
  description,
  iconAbout,
}: IAboutCompanyItem) {
  const inspectClassName = classNames(
    "AboutCompanyItem-Phoenix",
    { loading },
    className
  );

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box data-component={dataComponent} className={inspectClassName}>
          <Skeleton className="ds-loading-icon" />
          <Box className="ds-about-company-item-content">
            <Skeleton className="ds-loading-title" />
            <Skeleton className="ds-loading-description" />
          </Box>
        </Box>
      );
    }

    return (
      <Box data-component={dataComponent} className={inspectClassName}>
        {Boolean(iconAbout) && iconAbout}
        <Box className="ds-about-company-item-content">
          <Text className="ds-about-company-item-title">
            {Boolean(title) && title}
          </Text>
          <Text className="ds-about-company-item-description">
            {Boolean(label) && label}
          </Text>
          <Text className="ds-about-company-item-sub-description">
            {Boolean(description) && description}
          </Text>
        </Box>
      </Box>
    );
  }, [dataComponent, description, iconAbout, inspectClassName, label, loading, title]);

  return renderContent();
}
