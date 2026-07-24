import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IInputMultilines } from "./types";
export * from "./types";

/**
 * InputMultilines
 * @example
 *   <InputMultilines
 *    column= {50}
      row= {10}
      label= "Observação"
      widthLoading= {365}
      heightLoading= {150}
      borderRadiusLoading= {10}
      error=""
      loading= {false}
    />
 * @param label atributo do tipo string.
 * @param column atributo do tipo number. Especifica a largura visivel da area do input.
 * @param row atributo do tipo number. Especifica o numero de linhas visivel da area do input.
 * @param widthLoading atributo do tipo number. Largura do loading (Caixa input).
 * @param heightLoading atributo do tipo number. Altura do loading (Caixa input).
 * @param borderRadiusLoading atributo do tipo number. Borda do loading (Caixa input).
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function InputMultilines({
  error = "",
  loading = false,
  className,
  dataComponent = "InputMultilines",
  label,
  column,
  row,
  widthLoading,
  heightLoading,
  borderRadiusLoading,
  dataTestId,
}: IInputMultilines) {
  const inspectClassName = classNames(
    "InputMultilines-Phoenix",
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
            <Skeleton
              width={widthLoading}
              height={heightLoading}
              borderRadius={borderRadiusLoading}
            />
            <Skeleton className="ds-skeleton-title" />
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
          <textarea
            cols={column}
            rows={row}
            placeholder=""
            className="ds-text-area"
            wrap="soft"
          />
          <Text className="ds-label">{label}</Text>
        </Box>
      );
    },
    [
      borderRadiusLoading,
      column,
      dataComponent,
      dataTestId,
      heightLoading,
      inspectClassName,
      label,
      row,
      widthLoading,
    ]
  );

  return renderContent(error, loading);
}
