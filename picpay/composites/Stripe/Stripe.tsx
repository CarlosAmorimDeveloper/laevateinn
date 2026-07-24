import classNames from "classnames";
import { useCallback } from "react";
import { StripeProps } from "../../../types/Stripe";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";

/**
 * Stripe
 * @example
 <Stripe
    backgroundColor="#9ADBC2"
    children={(
      <Text className="ds-strip-description">
        Este ativo está na sua <u>Carteira</u>
      </Text>
    )}
  />
 * @param backgroundColor atributo do tipo string.
 * @param children atributo do tipo string.
 * @param loading atributo do tipo boolean.
 * @param error atributo do tipo string.
 * @param dataTestId atributo do tipo string.
 * @returns
*/

export function Stripe({
  className,
  dataComponent = "Stripe",
  backgroundColor,
  children,
  loading,
  error,
  dataTestId,
}: StripeProps) {
  const inspectClassName = classNames("Stripe-Picpay", { loading }, className);

  const renderContent = useCallback(() => {
    if (loading) {
      return <Skeleton data-testid={dataTestId} width={"100%"} height={32} />;
    }

    if (error) {
      return <Text data-testid={dataTestId}>{error}</Text>;
    }

    return (
      <Box
        data-componenet={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
        style={{ backgroundColor }}
      >
        {children}
      </Box>
    );
  }, [
    backgroundColor,
    children,
    dataComponent,
    dataTestId,
    error,
    inspectClassName,
    loading,
  ]);

  return renderContent();
}
