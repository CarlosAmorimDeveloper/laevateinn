import classNames from "classnames";
import { useCallback } from "react";
import { Card } from "../../../dash/composites/Card/Card";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Link } from "../../../src/components/primitives/Link/Link";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IFinancialTransactionsCard } from "./types";
export * from "./types";

/**
 * FinancialTransactionsCard
 * @example
 *   <FinancialTransactionsCard
 *    number= "15"
      title= "Ativo BR"
      iconButton= {FloatingActionButton}
      onClickButton= {() => alert("Click botão")}
      href= ""
      error= ""
      loading= {false}
    />
 * @param number atributo do tipo string.
 * @param title atributo do tipo string.
 * @param iconButton atributo do tipo string. (Icone)
 * @param onClickButton atributo do tipo function.
 * @param href atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function FinancialTransactionsCard({
  error = "",
  loading = false,
  className,
  dataComponent = "FinancialTransactionsCard",
  number,
  title,
  iconButton,
  onClickButton,
  href = "",
  dataTestId,
}: IFinancialTransactionsCard) {
  const inspectClassName = classNames(
    "FinancialTransactionsCard-Phoenix",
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
            dataTestId={dataTestId}
          >
            <Skeleton className="ds-skeleton" />
          </Box>
        );
      }
      if (error) {
        return <Text dataTestId={dataTestId}>{error}</Text>;
      }
      return (
        <Card
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          <Box className="ds-container">
            <Link
              href={href}
              onClick={onClickButton}
              className="ds-button-icon"
              dataTestId="financial-transactions-card-click"
            >
              <Image src={iconButton} className="ds-icon" />
            </Link>
            <Text className="ds-number">{number}</Text>
            <Text className="ds-title">{title}</Text>
          </Box>
        </Card>
      );
    },
    [
      dataComponent,
      dataTestId,
      href,
      iconButton,
      inspectClassName,
      number,
      onClickButton,
      title,
    ]
  );

  return renderContent(error, loading);
}
