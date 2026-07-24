import { ArrowSort } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IBrokerageNoteHeader } from "./types";
export * from "./types";

/**
 * BrokerageNoteHeader
 * @example
 *   <BrokerageNoteHeader
      loading={false}
      icon={<ArrowSort.Web fill="#333333" width={16} height={16} />}
      titleDate={"Data"}
      titleDownload={ "Baixar em PDF" }
      titleView={ "Visualizar" }
    />
 * @param descriptionDate atributo do tipo string
 * @param onClickDownload atributo do tipo function
 * @param onClickMail atributo do tipo function
 * @param onClickView atributo do tipo function
 * @returns retorna um JSX.Element.
 */

export function BrokerageNoteHeader({
  error = "",
  loading = false,
  className,
  dataComponent = "BrokerageNoteHeader",
  titleDate,
  icon = <ArrowSort.Web fill="#333333" width={14} height={14} />,
  // titleMail,
  titleDownload,
  titleView,
  onClickDate,
  dataTestId,
}: IBrokerageNoteHeader) {
  const inspectClassName = classNames(
    "BrokerageNoteHeader-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(() => {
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
          <Box className="ds-box-title" onClick={onClickDate}>
            {Boolean(titleDate) && (
              <Text className="ds-title-date">{titleDate}</Text>
            )}
            <Box className="ds-icon">{icon}</Box>
          </Box>

          {/* <Box className="ds-separator">
                {Boolean(titleMail) && (
                  <Text className="ds-title-mail">{titleMail}</Text>
                )}
              </Box> */}

          <Box className="ds-separator">
            {Boolean(titleDownload) && (
              <Text className="ds-title-download">{titleDownload}</Text>
            )}
          </Box>

          <Box className="ds-separator">
            {Boolean(titleView) && (
              <Text className="ds-title-view">{titleView}</Text>
            )}
          </Box>
        </Box>
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    error,
    icon,
    inspectClassName,
    loading,
    onClickDate,
    titleDate,
    titleDownload,
    titleView,
  ]);

  return renderContent();
}
