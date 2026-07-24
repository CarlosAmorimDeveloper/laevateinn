import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IDocumentItemHeader } from "./types";
export * from "./types";

/**
 * DocumentItemHeader
 * @example
 *   <DocumentItemHeader
      titleDate="Data"
      titleType="Tipo"
      titleUpload="Upload"
      titleView="Visializar"
      onClickDate={() => {}}
      onClickType={() => {}}
      icon={<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
    />
 * @param titleDate atributo do tipo string. Valor padrão: "Data"
 * @param titleType atributo do tipo string. Valor padrão: "Tipo"
 * @param titleUpload atributo do tipo string. Valor padrão: "Upload"
 * @param titleView atributo do tipo string. Valor padrão: "Visializar"
 * @param onClickDate atributo do tipo function. Valor padrão: {() => {}}
 * @param onClickType atributo do tipo function. Valor padrão: {() => {}}
 * @param icon atributo do tipo JSX.Element. Valor Padrão: <ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function DocumentItemHeader({
  className,
  dataComponent = "DocumentItemHeader",
  icon,
  onClickDate,
  onClickType,
  titleDate,
  titleType,
  titleUpload,
  titleView,
  dataTestId,
}: IDocumentItemHeader) {
  const inspectClassName = classNames("DocumentItemHeader-Dash", className);
  return (
    <Box
      className={inspectClassName}
      data-component={dataComponent}
      data-testid={dataTestId}
    >
      <Link
        className="ds-box-icon"
        onClick={onClickType}
        href="://"
        data-testid="document-item-header-click-type"
      >
        <Text>{titleType}</Text>
        {icon}
      </Link>
      <Link
        className="ds-box-icon-date"
        onClick={onClickDate}
        href="://"
        data-testid="document-item-header-click-date"
      >
        <Text>{titleDate}</Text>
        {icon}
      </Link>
      <Text className="ds-box-text">{titleView}</Text>
      <Text className="ds-box-text">{titleUpload}</Text>
    </Box>
  );
}
