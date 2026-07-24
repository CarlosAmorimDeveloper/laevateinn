import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text/Text";
import "./styles.less";
import { IAccountLabel } from "./types";
export * from "./types";

/**
 * AccountLabel
 * @example
 *   <AccountLabel
 *    icon= {<FlagBraCircle.Web width={16} height={16} />}
      title= {"00025-1"}
      widthLoading= {100}
      heightLoading= {24}
      radiusLoading= {8}
      error={""}
      loading= {false}
    />
 * @param icon atributo do tipo string. (Icone)
 * @param title atributo do tipo string.
 * @param widthLoading atributo do tipo number. (Loading)
 * @param heightLoading atributo do tipo number. (Loading)
 * @param radiusLoading atributo do tipo number. (Loading)
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function AccountLabel({
  error = "",
  loading = false,
  className,
  dataComponent = "AccountLabel",
  icon,
  title,
  widthLoading,
  heightLoading,
  radiusLoading,
  dataTestId,
}: IAccountLabel) {
  const inspectClassName = classNames("AccountLabel-Dash", className);
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            data-testid={dataTestId}
          >
            <Skeleton
              width={widthLoading}
              height={heightLoading}
              borderRadius={radiusLoading}
            />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <>
          {Boolean(title) && (
            <Box
              className={inspectClassName}
              data-component={dataComponent}
              data-testid={dataTestId}
            >
              {/* <Image src={icon} width={16} height={16} /> */}
              {icon}
              <Text className="ds-title ">{title}</Text>
            </Box>
          )}
        </>
      );
    },
    [
      dataComponent,
      dataTestId,
      heightLoading,
      icon,
      inspectClassName,
      radiusLoading,
      title,
      widthLoading,
    ]
  );

  return renderContent(error, loading);
}
