import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ITradeResumeItem } from "./types";

import React from "react";
import { Link } from "../../../src/components/primitives/Link";
import "./styles.less";
export * from "./types";

/**
 * TradeResumeItem
 * @example
 *   <TradeResumeItem
 *        iconFlag= {<FlagSquareUs.Web fill="#3333"  width={23} height={23} />}
          title= "R$ 0,00"
          label= "Taxa de corretagem"
          icon= {<FeedbackInfo.Web fill="#486DE8" width={16} height={16} />}
          onClickIcon={() => {}}
          editIcon = {<Edit.Web fill="#238662" width={21} height={21} />}
          onClickEdit= {() => {}}
          hasTopBorder={false}
          hasBottomBorder={false}
          href= ""
          loading= {false}
          error= ""
    />
 * @param iconFlag atributo do tipo JSX.Element. (<FlagSquareUs.Web fill="#3333"  width={23} height={23} />)
 * @param title atributo do tipo string.
 * @param label atributo do tipo string.
 * @param icon atributo do tipo JSX.Element. (<FeedbackInfo.Web fill="#486DE8" width={16} height={16} />)
 * @param onClickIcon atributo do tipo function. (do icon)
 * @param editIcon atributo do tipo JSX.Element. (<Edit.Web fill="#238662" width={21} height={21} />)
 * @param onClickEdit atributo do tipo function. (do editIcon)
 * @param hasTopBorder atributo do tipo boolean.
 * @param hasBottomBorder atributo do tipo boolean.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean.
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function TradeResumeItem({
  className,
  dataComponent = "TradeResumeItem",
  error = "",
  icon,
  label,
  loading = false,
  title,
  href = "",
  editIcon,
  hasTopBorder,
  hasBottomBorder,
  onClickIcon,
  onClickEdit,
  iconFlag,
  dataTestId,
}: ITradeResumeItem) {
  const inspectClassName = classNames(
    "TradeResumeItem-Picpay",
    { loading, hasTopBorder, hasBottomBorder },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box className={inspectClassName} data-testid={dataTestId}>
          <Skeleton className="ds-skeleton-loading" />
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
          <Box className="ds-description">
            <Box className="ds-icon-title">
              {Boolean(iconFlag) && (
                <Box className="ds-icon-flag">{iconFlag}</Box>
              )}
              {Boolean(title) && <Text className="ds-title">{title}</Text>}
            </Box>
            <Box className="ds-container-icon">
              {Boolean(label) && <Text className="ds-label">{label}</Text>}
              {Boolean(icon && onClickIcon) && (
                <Box className="ds-icon" onClick={onClickIcon}>
                  {icon}
                </Box>
              )}
            </Box>
          </Box>
          {Boolean(editIcon) && (
            <Link
              href={href}
              onClick={onClickEdit}
              data-testid="trade-resume-item-edit-click"
              className="ds-footer-edit-icon"
            >
              {editIcon}
            </Link>
          )}
        </Box>
      </Box>
    );
  }, [
    dataComponent,
    dataTestId,
    editIcon,
    error,
    href,
    icon,
    iconFlag,
    inspectClassName,
    label,
    loading,
    onClickEdit,
    onClickIcon,
    title,
  ]);

  return renderContent();
}
