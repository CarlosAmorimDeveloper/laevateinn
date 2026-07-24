import classNames from "classnames";
import { useCallback } from "react";
import { Button } from "../../../dash/composites/Button";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IChangeConfirmation } from "./types";
export * from "./types";

/**
 * ChangeConfirmation
 * @example
 *   <ChangeConfirmation
 *    icon= {FileCheckBlack}
      title= "Salvar Alterações?"
      description= "A short passage of text..."
      labelSecondary= "Não"
      hrefSecondary= ""
      onClickSecondary= {()=> {}}
      labelPrimary= "Sim"
      hrefPrimary= ""
      onClickPrimary= {()=> {}}
      error={""}
      loading={false}
      widthLoading= {251}
      heightLoading= {229}
      borderRadiusLoading= {8}
    />
 * @param icon atributo do tipo string. Icon.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param labelSecondary atributo do tipo string.
 * @param hrefSecondary atributo do tipo string.
 * @param onClickSecondary atributo do tipo function.
 * @param labelPrimary atributo do tipo string.
 * @param hrefPrimary atributo do tipo string.
 * @param onClickPrimary atributo do tipo function.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param widthLoading atributo do tipo number. Largura do loading (Caixa input).
 * @param heightLoading atributo do tipo number. Altura do loading (Caixa input).
 * @param borderRadiusLoading atributo do tipo number. Borda do loading (Caixa input).
 * @returns retorna um JSX.Element.
 */

export function ChangeConfirmation({
  error = "",
  loading = false,
  className,
  dataComponent = "ChangeConfirmation",
  icon,
  title,
  description,
  labelSecondary,
  hrefSecondary = "",
  onClickSecondary,
  labelPrimary,
  hrefPrimary = "",
  onClickPrimary,
  widthLoading,
  heightLoading,
  borderRadiusLoading,
  dataTestId,
}: IChangeConfirmation) {
  const inspectClassName = classNames(
    "ChangeConfirmation-Phoenix",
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
          <Image src={icon} className="ds-icon" />
          <Text className="ds-title">{title}</Text>
          <Text className="ds-description">{description}</Text>
          <Box className="ds-buttons">
            <Button
              mode="secondary"
              href={hrefSecondary}
              onClick={onClickSecondary}
              className="ds-button-secondary"
              dataTestId="change-confirmation-click-secondary"
            >
              <Text className="ds-label-secondary">{labelSecondary}</Text>
            </Button>
            <Box className="ds-separator" />
            <Button
              mode="primary"
              href={hrefPrimary}
              onClick={onClickPrimary}
              className="ds-button-primary"
              dataTestId="change-confirmation-click-primary"
            >
              <Text className="ds-label-primary">{labelPrimary}</Text>
            </Button>
          </Box>
        </Box>
      );
    },
    [
      borderRadiusLoading,
      dataComponent,
      dataTestId,
      description,
      heightLoading,
      hrefPrimary,
      hrefSecondary,
      icon,
      inspectClassName,
      labelPrimary,
      labelSecondary,
      onClickPrimary,
      onClickSecondary,
      title,
      widthLoading,
    ]
  );

  return renderContent(error, loading);
}
