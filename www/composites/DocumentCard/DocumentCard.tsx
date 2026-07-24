import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Text } from "../../../src/components/primitives/Text";
import { OfficeBuildingOutline } from "../../Icons";
import "./styles.less";
import { IDocumentCard } from "./types";
export * from "./types";

/**
 * DocumentCard
 * @example
 * <DocumentCard
    title="Órgãos Reguladores"
     data=[
      { id: "1", label: "Banco Central", href: "#", iconName: ArrowRightAngle },
      { id: "2", label: "CVM", href: "#", iconName: ArrowRightAngle },
      { id: "3", label: "BCB", href: "#", iconName: ArrowRightAngle },
      { id: "4", label: "B3", href: "#", iconName: ArrowRightAngle },
    ]
   />
 * @param title atributo do tipo string.
 * @param data atributo do tipo ILink[]. Renderiza a lista de links.
 * @returns retorna um JSX.Element.
 */
export function DocumentCard({
  dataComponent = "DocumentCard",
  className,
  title,
  titleIcon = OfficeBuildingOutline,
  data,
  dataTestId,
}: IDocumentCard) {
  const inpectClassName = classNames("DocumentCard-Institutional", className);
  const renderContent = useCallback(() => {
    return (
      <Box
        data-component={dataComponent}
        className={inpectClassName}
        dataTestId={dataTestId}
      >
        <Box className="ds-header">
          <Box className="ds-icon-container">
            <Image src={titleIcon} />
          </Box>
          <h2 className="ds-title">{title}</h2>
        </Box>
        <Box className="ds-links-container">
          {data.map(
            (link) =>
              Boolean(link.label) && (
                <Box className="ds-link-wrapper" key={link.id}>
                  <a
                    href={link.href}
                    className="ds-link-anchor"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Text className="ds-link-name">{link.label}</Text>
                    <Image src={link.iconName} className="ds-link-icon" />
                  </a>
                </Box>
              )
          )}
        </Box>
      </Box>
    );
  }, [data, dataComponent, dataTestId, inpectClassName, title, titleIcon]);
  return renderContent();
}
