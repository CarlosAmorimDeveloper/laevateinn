import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IBreadcrumbStepItem } from "./types";
export * from "./types";

/**
 * BreadcrumbStepItem
 * @example
 *   <BreadcrumbStepItem
      loading={false}
      hasBold={true}
      active={false}
      label="3. Resumo e senha"
      labelColor="#00CB00"
      separatorIcon={<ChevronRight.Web height={50} width={50} fill="#E4E4E4" />}
      onClick={() =>{}}
     />
 * @param loading atributo do tipo boolean.
 * @param active atributo do tipo boolean.
 * @param hasBold atributo do tipo boolean.
 * @param separatorIcon atributo do tipo JSX.Element.
 * @param label atributo do tipo string.
 * @param labelColor atributo do tipo string.
 * @param onClick atributo do tipo MouseEventHandler.
 * @returns retorna um JSX.Element.
 */

export function BreadcrumbStepItem({
  dataComponent = "BreadcrumbStepItem",
  className,
  active,
  loading = false,
  label,
  labelColor,
  hasBold = true,
  separatorIcon,
  onClick,
  dataTestId,
}: IBreadcrumbStepItem) {
  const inspectClassName = classNames(
    "BreadcrumbStepItem-Phoenix",
    { loading, hasBold, active },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Skeleton height={50} width={228} borderRadius={4} />
        </Box>
      );
    }

    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        onClick={onClick}
        dataTestId="breadcrumb-step-item-click"
      >
        <Box>
          <Text
            className="ds-breadcrumb-step-label"
            style={{ color: labelColor }}
          >
            {label}
          </Text>
          <Box className="ds-breadcrumb-step-line" />
        </Box>
        {separatorIcon && (
          <Box className="ds-breadcrumb-separator">{separatorIcon}</Box>
        )}
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    inspectClassName,
    label,
    labelColor,
    loading,
    onClick,
    separatorIcon,
  ]);

  return renderContent();
}
