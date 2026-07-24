import classNames from "classnames";
import { useCallback } from "react";
import { Button } from "../../../dash/composites/Button";
import { Label } from "../../../dash/composites/Label";

import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IEditPhotoFooter } from "./types";
export * from "./types";

/**
 * EditPhotoFooter
 * @example
 *   <EditPhotoFooter
        title= "Fotografia"
        description= "12/09/2022 - 13h32"
        buttonLabelUpdate= "Trocar foto"
        buttonLabelSave= "Salvar"
        onClickSave= ""
        onClickUpdate= ""
      >
        <Image src={LogoWhite} />
      </EditPhotoFooter>
 * @param children renderizará a parte superior do card.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param buttonLabelUpdate atributo do tipo string para o nome do botão.
 * @param onClickUpdate retorna caminho para URL.
 * @param buttonLabelSave atributo do tipo string para o nome do botão.
 * @param onClickSave retorna caminho para URL.
 * @param loading atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */

export function EditPhotoFooter({
  buttonLabelSave,
  buttonLabelUpdate,
  children,
  className,
  dataComponent = "EditPhotoFooter",
  description,
  error,
  loading = false,
  onClickSave,
  onClickUpdate,
  title,
  dataTestId,
}: IEditPhotoFooter) {
  const inspectClassName = classNames("EditPhotoFooter-Phoenix", className);

  const renderContent = useCallback(
    (error?: string, loading?: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            dataTestId={dataTestId}
          >
            {children}
            <Skeleton className="ds-loading" />
          </Box>
        );
      }
      if (error) {
        return <Text dataTestId={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          {children}
          <Box className="ds-footer">
            <Label
              description={description}
              title={title}
              fontSizeDescription="1.21rem"
              className="ds-labels"
            />
            <Box className="ds-section-buttons">
              <Button
                mode="secondary"
                href={onClickUpdate}
                className="ds-button-update"
              >
                {buttonLabelUpdate}
              </Button>
              <Button
                mode="primary"
                href={onClickSave}
                className="ds-button-save"
              >
                {buttonLabelSave}
              </Button>
            </Box>
          </Box>
        </Box>
      );
    },
    [
      buttonLabelSave,
      buttonLabelUpdate,
      children,
      dataComponent,
      dataTestId,
      description,
      inspectClassName,
      onClickSave,
      onClickUpdate,
      title,
    ]
  );

  return renderContent(error, loading);
}
