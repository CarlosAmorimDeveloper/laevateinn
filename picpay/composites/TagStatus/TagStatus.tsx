import {
  DangerOutline,
  FeedbackInfo,
  FeedbackSuccess,
  FeedbackWarning,
} from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ITagStatus } from "./types";
export * from "./types";

/**
 * TagStatus
 * @example
 *   <TagStatus
        type= "execute"
        labelTag= "Executado"
        loading= {false}
    />
 * @param type atributo do tipo OrderStatus.
 * @param labelTag atributo do tipo string.
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function TagStatus({
  loading = false,
  className,
  dataComponent = "TagStatus",
  type,
  labelTag,
  dataTestId,
}: ITagStatus) {
  const inspectClassName = classNames(
    "TagStatus-Picpay",
    { loading },
    type,
    className
  );

  const renderIcon = useCallback(
    (type?: "execute" | "canceled" | "opened" | "partial-executed") => {
      if (type === "canceled")
        return <DangerOutline.Web fill="#E62320" height={16} width={16} />;
      if (type === "opened")
        return <FeedbackInfo.Web fill="#486DE8" height={16} width={16} />;
      if (type === "partial-executed")
        return <FeedbackWarning.Web fill="#F7B228" height={16} width={16} />;
      return <FeedbackSuccess.Web fill="#318C6E" height={16} width={16} />;
    },
    []
  );

  const renderContent = useCallback(
    (loading: boolean) => {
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
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Box className="ds-tag">
            {renderIcon(type)}
            <Text className="ds-label">{labelTag}</Text>
          </Box>
        </Box>
      );
    },
    [dataComponent, dataTestId, inspectClassName, labelTag, renderIcon, type]
  );

  return renderContent(loading);
}
