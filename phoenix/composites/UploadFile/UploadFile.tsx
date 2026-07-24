import { FileUpload } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Button } from "../../../dash/composites/Button/Button";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IUploadFile } from "./types";
export * from "./types";

/**
 * UploadFile
 * @example
 *   <UploadFile
       loading={false}
       titleHasBold={false}
       error=""
       description="PNG, JPG, GIF de até 20MB"
       title="Faça um upload ou arraste para cá"
       buttonName="Procurar arquivo"
       iconName={<FileUpload.Web width={64} height={64} fill="#6B7280" />}
     />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean.
 * @param iconName atributo do tipo string.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param titleHasBold atributo do tipo string.
 * @param buttonName atributo do tipo string.
 * @param onClick atributo do tipo function.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function UploadFile({
  buttonName = "Procurar arquivo",
  className,
  dataComponent = "UploadFile",
  description = "PNG, JPG, GIF de até 20MB",
  error = "",
  iconName = <FileUpload.Web width={64} height={64} fill="#6B7280" />,
  loading = false,
  onClick,
  title = "Faça um upload ou arraste para cá",
  titleHasBold = false,
  dataTestId,
}: IUploadFile) {
  const inspectClassName = classNames(
    "UploadFile-Phoenix",
    { titleHasBold, loading },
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
            <Skeleton className="ds-upload-file-skeleton-icon" />
            <Skeleton className="ds-upload-file-skeleton-title" />
            <Skeleton className="ds-upload-file-skeleton-description" />
            <Skeleton className="ds-upload-file-skeleton-button" />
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
          {iconName}
          <Box className="ds-upload-labels-wrapper">
            {Boolean(title) && (
              <Text className="ds-upload-file-title">{title}</Text>
            )}
            {Boolean(description) && (
              <Text className="ds-upload-file-description">{description}</Text>
            )}
          </Box>
          <Button
            mode="primary"
            href="://"
            className="ds-upload-file-button"
            onClick={onClick}
            dataTestId="upload-file-click"
          >
            <Text className="ds-upload-file-button-name">
              {Boolean(buttonName) && buttonName}
            </Text>
          </Button>
        </Box>
      );
    },
    [
      buttonName,
      dataComponent,
      dataTestId,
      description,
      iconName,
      inspectClassName,
      onClick,
      title,
    ]
  );

  return renderContent(error, loading);
}
