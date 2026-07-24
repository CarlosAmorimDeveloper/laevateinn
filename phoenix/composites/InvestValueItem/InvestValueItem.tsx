import { ArrowRightMonotalic } from "@laevateinn/temple/liga";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IInvestValueItem } from "./types";
export * from "./types";

/**
 * InvestValueItem
 * @example
 *   <InvestValueItem
      loading={false}
      label="R$"
      price="5"
      iconName={<ArrowRightMonotalic.Web />}
      href=""
      onClick={() => alert("Click")}
     />
 * @param loading atributo do tipo boolean.
 * @param label atributo do tipo string que recebe a moeda.
 * @param price atributo do tipo string que recebe o valor.
 * @param iconName atributo do tipo ReactNode que renderiza o ícone.
 * @param href atributo do tipo string.
 * @param onClick atributo do tipo MouseEventHandler.
 * @returns retorna um JSX.Element.
 */

export function InvestValueItem({
  dataComponent = "InvestValueItem",
  className,
  loading = false,
  label,
  price,
  iconName = <ArrowRightMonotalic.Web width={24} height={16} />,
  href = "",
  onClick,
  dataTestId,
}: IInvestValueItem) {
  const inspectClassName = classNames(
    "InvestValueItem-Phoenix",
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
            dataTestId={dataTestId}
          >
            <Skeleton className="ds-investvalue-skeleton" />
          </Box>
        );
      }
      return (
        <Link
          className={inspectClassName}
          data-component={dataComponent}
          onClick={onClick}
          dataTestId={dataTestId}
          href={href}
        >
          {Boolean(label) && <Text className="ds-label">{label}</Text>}
          {Boolean(price) ? (
            <Text className="ds-price">{price}</Text>
          ) : (
            <Text className="ds-price">&nbsp;</Text>
          )}
          <Box className="ds-icon-arrow">{iconName}</Box>
        </Link>
      );
    },
    [
      dataComponent,
      dataTestId,
      href,
      iconName,
      inspectClassName,
      label,
      onClick,
      price,
    ]
  );

  return renderContent(loading);
}
