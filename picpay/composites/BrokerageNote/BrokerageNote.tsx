import { FileDownload, FileSearch } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IBrokerageNote } from "./types";
export * from "./types";

/**
 * BrokerageNote
 * @example
 *   <BrokerageNote
      descriptionDate='21/11'
      onClickDownload={() =>{}}
      onClickView={() =>{}}
    />
 * @param descriptionDate atributo do tipo string.
 * @param onClickDownload atributo do tipo function.
 * @param onClickView atributo do tipo function.
 * @returns retorna um JSX.Element.
 */

export function BrokerageNote({
  error = "",
  loading = false,
  className,
  dataComponent = "BrokerageNote",
  descriptionDate,
  hrefDownload,
  hrefView,
  onClickDownload,
  onClickView,
  dataTestId,
}: //hrefMail,
//onClickMail,
IBrokerageNote) {
  const inspectClassName = classNames(
    "BrokerageNote-Picpay",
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
            <Skeleton className="ds-skeleton" />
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
          <Box className="ds-container">
            {Boolean(descriptionDate) && (
              <Box className="ds-box-description">
                <Text className="ds-description-date">{descriptionDate}</Text>
              </Box>
            )}

            {/* {onClickMail && (
              <Box className="ds-separator" onClick={onClickMail}>
                <Box className="ds-box-color">
                  <Image src={MailBlack} className="ds-icon" />
                  <EnvelopePicpay.Web fill="#33333" width={16} height={16} />
                </Box>
              </Box>
            )} */}

            {onClickDownload && (
              <Box
                className="ds-separator"
                data-testid="brokerage-note-click-download"
                onClick={onClickDownload}
              >
                <Box className="ds-box-color">
                  <FileDownload.Web fill="#333333" width={16} height={16} />
                </Box>
              </Box>
            )}

            {onClickView && (
              <Box
                className="ds-separator"
                data-testid="brokerage-note-click-view"
                onClick={onClickView}
              >
                <Box className="ds-box-color">
                  <FileSearch.Web fill="#333333" width={16} height={16} />
                </Box>
              </Box>
            )}
          </Box>
        </Box>
      );
    },
    [
      inspectClassName,
      dataComponent,
      dataTestId,
      descriptionDate,
      onClickDownload,
      onClickView,
    ]
  );

  return renderContent(error, loading);
}
