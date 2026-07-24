import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IDocumentInformationItem } from "./types";
export * from "./types";

/**
 * DocumentInformationItem
 * @example
 *   <DocumentInformationItem
      error={'error'}
      loading
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function DocumentInformationItem({
  error = "",
  loading = false,
  className,
  dataComponent = "DocumentInformationItem",
  date,
  document,
  hrefUpload,
  hrefView,
  iconUpload,
  iconView,
  viewClick,
  uploadClick,
  dataTestId,
}: IDocumentInformationItem) {
  const inspectClassName = classNames(
    "DocumentInformationItem-Dash",
    className
  );

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Skeleton
            borderRadius={16}
            width={"100%"}
            height={50}
            dataTestId={dataTestId}
          />
        );
      }
      if (error) {
        return <Text dataTestId={dataTestId}>{error}</Text>;
      }

      const ViewComponent = () => {
        if (hrefView) {
          return (
            <Link href={hrefView} className="ds-view">
              <Image src={iconView} onClick={viewClick} />
            </Link>
          );
        }
        return (
          <Box className="ds-view">
            <Image src={iconView} onClick={viewClick} />
          </Box>
        );
      };

      const UploadComponent = () => {
        if (hrefView) {
          return (
            <Link href={hrefUpload} className="ds-upload">
              <Image src={iconUpload} onClick={uploadClick} />
            </Link>
          );
        }
        return (
          <Box className="ds-upload">
            <Image src={iconUpload} onClick={uploadClick} />
          </Box>
        );
      };

      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          <Text className="ds-document">{document}</Text>
          <Text className="ds-date">{date}</Text>
          <ViewComponent />
          <UploadComponent />
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      date,
      document,
      hrefUpload,
      hrefView,
      iconUpload,
      iconView,
      inspectClassName,
      uploadClick,
      viewClick,
    ]
  );

  return renderContent(error, loading);
}
