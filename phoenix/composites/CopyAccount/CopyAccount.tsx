import { CopyRight } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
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
      title="1234"
      description="Banco"
      iconName={<CopyRight.Web fill={"#000"} />}
      onCopyClick={() => alert("Click")}
     />
 * @param loading atributo do tipo boolean.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param iconName atributo do tipo ReactNode, que renderiza o ícone.
 * @param onCopyClick atributo do tipo MouseEventHandler.
 * @returns retorna um JSX.Element.
 */

export function CopyAccount({
  className,
  dataComponent = "CopyAccount",
  loading = false,
  title,
  description,
  iconName = <CopyRight.Web fill={"#000"} height={24} width={24} />,
  onCopyClick,
}: ICopyAccount) {
  const inspectClassName = classNames(
    "CopyAccount-Phoenix",
    { loading },
    className
  );
  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box data-component={dataComponent} className={inspectClassName}>
            <Skeleton className="ds-copy-account-skeleton" />
          </Box>
        );
      }
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          onClick={onCopyClick}
        >
          <>{Boolean(iconName) && <>{iconName}</>}</>
          <Text className="ds-copy-account-title">
            {Boolean(title) && title}
          </Text>
          <Text className="ds-copy-account-description">
            {Boolean(description) && description}
          </Text>
        </Box>
      );
    },
    [dataComponent, description, iconName, inspectClassName, onCopyClick, title]
  );

  return renderContent(loading);
}
