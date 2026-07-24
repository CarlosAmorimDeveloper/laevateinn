import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { SensitiveInfo } from "../SensitiveInfo";
import "./styles.less";
import { ITextBalance } from "./types";

import React from "react";
export * from "./types";

/**
 * TextBalance
 * @example
 *   <TextBalance
 *    loading={false}
      title={"Investimentos em dólar"}
      value={"2,332.79"}
 *   />
 * @returns retorna um JSX.Element.
 */

export function TextBalance({
  title,
  value,
  loading,
  sensitiveInfo,
  whiteText,
  dataTestId,
}: ITextBalance) {
  const inspectClassName = classNames("TextBalance-Picpay", { whiteText });

  const Value = () => {
    if (sensitiveInfo) {
      return (
        <Box className="ds-sensitive-info">
          <SensitiveInfo maxWidth={70} />
        </Box>
      );
    }
    return <Text className="ds-value">{value}</Text>;
  };

  return (
    <Box className={inspectClassName} data-testid={dataTestId}>
      <Box>
        <Text className="ds-sub-title">{title}</Text>
        {loading ? <Skeleton width={80} height={18} /> : <Value />}
      </Box>
    </Box>
  );
}
