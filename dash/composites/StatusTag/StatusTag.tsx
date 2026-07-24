import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IStatusTag } from "./types";
export * from "./types";

/**
 * StatusTag
 * @example
 *   <StatusTag
      name="Ativo"
      status="active"
      borderRadius={12}
      paddingTop={8}
      paddingRight={16}
      paddingBottom={8}
      paddingLeft={16}
      loading={false}
      error=""
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param status atributo do tipo select.
 * @param borderRadius atributo do tipo string ou number.
 * @param paddingBottom atributo do tipo string ou number.
 * @param paddingLeft atributo do tipo string ou number.
 * @param paddingRight atributo do tipo string ou number.
 * @param paddingTop atributo do tipo string ou number.
 * @param name atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function StatusTag({
  error = "",
  loading = false,
  className,
  dataComponent = "StatusTag",
  status,
  borderRadius = 16,
  paddingBottom = 8,
  paddingLeft = 16,
  paddingRight = 16,
  paddingTop = 8,
  name,
  dataTestId,
}: IStatusTag) {
  const inspectClassName = classNames(
    "StatusTag-Dash",
    { loading },
    status,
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
            <Skeleton className="ds-status-tag-skeleton" />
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
          style={{
            borderRadius,
            paddingBottom,
            paddingLeft,
            paddingRight,
            paddingTop,
          }}
        >
          <Text>{Boolean(name) && name}</Text>
        </Box>
      );
    },
    [
      borderRadius,
      dataComponent,
      dataTestId,
      inspectClassName,
      name,
      paddingBottom,
      paddingLeft,
      paddingRight,
      paddingTop,
    ]
  );

  return renderContent(error, loading);
}
