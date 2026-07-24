import classNames from "classnames";
import React from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IActionAlert } from "./types";
export * from "./types";
/**
 * ActionAlert
 * @example
 *   <ActionAlert
        title= "Essa é uma operação de risco"
        titleAlign= "center"
        titleDecoration= "underline"
        titleFontSize= 14
        titleWeight= "700"
        iconAction={<FeedbackWarning.Web fill="#F7B228" height={16} width={16} />}
        iconAlign= "center"
        loading={false}
    />
 * @param title atributo do tipo string.
 * @param titleAlign atributo do tipo select.
 * @param titleDecoration atributo do tipo select.
 * @param titleFontSize atributo do tipo string,
 * @param titleWeight atributo do tipo select,
 * @param iconAction atributo do tipo string.
 * @param iconAlign atributo do tipo string.
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function ActionAlert({
  className,
  dataComponent = "ActionAlert",
  loading = false,
  title,
  titleAlign,
  titleWeight,
  titleFontSize,
  titleDecoration,
  iconAction,
  iconAlign,
  dataTestId,
  ...props
}: IActionAlert) {
  const inspectClassName = classNames("ActionAlert-Picpay", className);
  if (loading) {
    return (
      <Skeleton
        width="100%"
        height={35}
        borderRadius={4}
        data-testid={dataTestId}
      />
    );
  } else {
    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
        {...props}
      >
        <Box style={{ alignSelf: iconAlign }}>
          {Boolean(iconAction) && iconAction}
        </Box>

        <Text
          className="ds-title"
          style={{
            fontWeight: titleWeight,
            textDecoration: titleDecoration,
            fontSize: titleFontSize,
          }}
        >
          {title}
        </Text>
      </Box>
    );
  }
}
