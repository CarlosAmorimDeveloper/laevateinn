import { Slot } from "@radix-ui/react-slot";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IHeading } from "./types";

export * from "./types";

/**
 * Heading
 * @example
 *  <Heading
 *   description= "A Liga é uma plataforma de investimentos feita todos,\nsimples e que vai te ajudar a lidar melhor com seu dinheiro."
 *   descriptionAlign= "start"
 *   descriptionFontSize= 20
 *   textSpacing= 24
 *   themeMode= "light"
 *   title= "É diferente e vai mudar\nseu jeito de investir"
 *   titleAlign= "start"
 *   titleFontSize= 48
 *  />
 * @param loading atributo do tipo boolean
 * @param description atributo do tipo string.
 * @param descriptionAlign atributo do tipo select.
 * @param descriptionFontSize atributo do tipo string ou number.
 * @param textSpacing atributo do tipo string ou number para espaçamento entre title e description. Valor default: 24.
 * @param themeMode atributo do tipo select para alterar cor do texto. Valor default: 'light'.
 * @param title atributo do tipo string.
 * @param titleAlign atributo do tipo select.
 * @param titleFontSize atributo do tipo string ou number.
 * @returns retorna um JSX.Element.
 */

export function Heading({
  className,
  dataComponent = "Heading",
  description,
  descriptionAlign,
  descriptionFontSize,
  loading = false,
  textSpacing = 24,
  themeMode = "light",
  title,
  titleAlign,
  titleFontSize,
  asChild = false,
  dataTestId,
}: IHeading) {
  const inspectClassName = classNames(
    "Heading-Institutional",
    { loading },
    themeMode,
    className
  );

  const Comp = asChild ? Slot : Text;

  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton />
          </Box>
        );
      }

      return (
        <Box data-component={dataComponent} className={inspectClassName}>
          {title && (
            <Comp
              className="ds-title-heading"
              style={{
                fontSize: titleFontSize,
                textAlign: titleAlign,
              }}
            >
              {title}
            </Comp>
          )}
          {description && (
            <Comp
              className="ds-description-heading"
              style={{
                fontSize: descriptionFontSize,
                marginTop: textSpacing,
                textAlign: descriptionAlign,
              }}
            >
              {description}
            </Comp>
          )}
        </Box>
      );
    },
    [
      Comp,
      dataComponent,
      dataTestId,
      description,
      descriptionAlign,
      descriptionFontSize,
      inspectClassName,
      textSpacing,
      title,
      titleAlign,
      titleFontSize,
    ]
  );

  return renderContent(loading);
}
