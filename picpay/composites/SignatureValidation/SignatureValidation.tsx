import { Check, Close } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ISignatureValidation } from "./types";
export * from "./types";

/**
 * SignatureValidation
 * @example
 *   <SignatureValidation
 *    title={'No mínimo 8 caracteres'}
 *    status={"approved"}
      error={'error'}
      loading
    />
 * @param title atributo do tipo string.
 * @param status atributo para definir status de aprovado ou rejeitado.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function SignatureValidation({
  error = "",
  loading = false,
  className,
  dataComponent = "SignatureValidation",
  title,
  status = "approved",
  dataTestId,
}: ISignatureValidation) {
  const inspectClassName = classNames(
    "SignatureValidation-Picpay",
    { loading },
    status,
    className
  );

  const renderIcon = useCallback(
    (status?: "approved" | "rejected" | "default") => {
      if (status === "approved") {
        return <Check.Web fill="#238662" className="ds-check" />;
      } else if (status === "rejected") {
        return <Close.Web fill="#E62320" className="ds-close-red" />;
      }
      return <Check.Web fill="#EBEBEB" className="ds-check" />;
    },
    []
  );

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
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
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          {renderIcon(status)}
          <Text className="ds-title">{title}</Text>
        </Box>
      );
    },
    [dataComponent, dataTestId, inspectClassName, renderIcon, status, title]
  );

  return renderContent(error, loading);
}
