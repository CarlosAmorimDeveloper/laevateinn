import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ILabel } from "./types";
export * from "./types";

/**
 * Label
 * @example
 *   <Label
        title="Juliana Almeida Santos"
        description="Não definido"
        fontSizeDescription="1.05rem"
    />
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param fontSizeDescription renderiza o tamanho da fonte do campo description
 * @returns retorna um JSX.Element.
 */

export function Label({
  loading = false,
  className,
  dataComponent = "Label",
  description,
  title,
  fontSizeDescription = "0.9rem",
  dataTestId,
}: ILabel) {
  const inspectClassName = classNames("Label-Dash", className);

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Skeleton width={"90%"} height={35} />
        </Box>
      );
    }
    return (
      <Box
        className={inspectClassName}
        data-component={dataComponent}
        data-testid={dataTestId}
      >
        <Text className="ds-title">{title}</Text>
        <Text
          className="ds-description"
          style={{ fontSize: fontSizeDescription }}
        >
          {description}
        </Text>
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    description,
    fontSizeDescription,
    inspectClassName,
    loading,
    title,
  ]);

  return renderContent();
}
