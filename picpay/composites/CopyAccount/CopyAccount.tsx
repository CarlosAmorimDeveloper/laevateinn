import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ICopyAccount } from "./types";
export * from "./types";

/**
 * CopyAccount
 * @example
 *   <CopyAccount
      loading={false}
      title="732"
      description="Banco"
      iconName={<Copy.Web height={24} width={24} />}
      onCopyClick={() => alert("Clicou")}
     />
 *@param description atributo do tipo string.
 *@param iconName atributo do tipo JSX.Element.
 *@param loading atributo do tipo boolean.
 *@param onCopyClick atributo do tipo function.
 *@param title atributo do tipo string.
 *@returns retorna um JSX.Element.
 */

export function CopyAccount({
  className,
  dataComponent = "CopyAccount",
  description,
  iconName,
  loading = false,
  onCopyClick,
  title,
  dataTestId,
}: ICopyAccount) {
  const inspectClassName = classNames(
    "CopyAccount-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-copy-account-skeleton" />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
          onClick={onCopyClick}
        >
          {Boolean(iconName) && iconName}
          <Text className="ds-copy-account-title">
            {Boolean(title) && title}
          </Text>
          <Text className="ds-copy-account-description">
            {Boolean(description) && description}
          </Text>
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      description,
      iconName,
      inspectClassName,
      onCopyClick,
      title,
    ]
  );

  return renderContent(loading);
}
