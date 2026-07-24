import { EyeClosed, EyeOpen, FeedbackInfo } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { IBalance } from "./types";
export * from "./types";

/**
 * Box
 * @example
 *  <Balance
      title={"Meu patrimônio"}
      loading={false}
      type={"profitability"}
      icon={<Wallet.Web height={20} width={20} fill='#238662'/>}
      sensitiveInfo={false}
      ContentSubscription={() => (
        <Box style={{ display: "flex" }}>
          <TextBalance
           loading={false}
           title={"Patrimônio total"}
           value={"22.332,79"}
          />
          <TextProfitability
           loading={false}
           currency={"R$"}
           title={"Patrimônio total"}
           value={"22.332,79"}
          />
        </Box>
      )}
 *  />
 * @param children retorna o filho que será renderizado dentro da Box.
 * @returns retorna um JSX.Element.
 */
export function Balance({
  title,
  type,
  region,
  icon,
  ContentSubscription,
  sensitiveInfo,
  toogleSensitive,
  onClickInfo,
  dataComponent,
  dataTestId,
  onClickCard,
  loading,
}: IBalance) {
  const inspectClassName = classNames("Balance-Picpay", {
    us: region === "us",
    br: region === "br",
    type: type === "balance",
    loading,
  });

  const renderContent = React.useCallback(() => {
    const EyeClosedIcon =
      type === "balance" ? (
        <EyeClosed.Web height={22} width={22} fill="#F5F5F5" />
      ) : (
        <EyeClosed.Web height={22} width={22} fill="#333333" />
      );
    const EyeOpened =
      type === "balance" ? (
        <EyeOpen.Web height={22} width={22} fill="#F5F5F5" />
      ) : (
        <EyeOpen.Web height={22} width={22} fill="#333333" />
      );

    if (loading) {
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Skeleton className="balance-skeleton" />
        </Box>
      );
    }

    return (
      <Box
        className={inspectClassName}
        data-component={dataComponent}
        data-testid={dataTestId}
        onClick={onClickCard}
      >
        <Box className="ds-header">
          <Box className="ds-left-content">
            {Boolean(icon) && icon}
            <Text className="ds-title">{title}</Text>
            {onClickInfo && (
              <FeedbackInfo.Web
                width={18}
                height={18}
                fill="#486DE8"
                onClick={(event) => {
                  event.stopPropagation();
                  if (onClickInfo) {
                    onClickInfo(event);
                  }
                }}
                data-testid={"balance-feedback-click"}
              />
            )}
          </Box>
          <Box
            onClick={(event) => {
              event.stopPropagation();
              if (toogleSensitive) {
                toogleSensitive(event);
              }
            }}
            style={{ padding: 8, paddingTop: 16 }}
          >
            {sensitiveInfo ? EyeOpened : EyeClosedIcon}
          </Box>
        </Box>
        <ContentSubscription />
      </Box>
    );
  }, [
    ContentSubscription,
    dataComponent,
    dataTestId,
    icon,
    inspectClassName,
    loading,
    onClickCard,
    onClickInfo,
    sensitiveInfo,
    title,
    toogleSensitive,
    type,
  ]);

  return renderContent();
}
