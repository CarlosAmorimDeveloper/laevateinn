import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";

import { Image } from "../../../src/components/primitives/Image";
import "./styles.less";
import { IContactCard } from "./types";
export * from "./types";

/**
 * ContactCard
 * @example
 *   <ContactCard
        title="Imprensa"
        label="Cupcake danish tiramisu powder soda ginger cake. Dessert carrot cake tartsweet marzipan."
        iconMail={EmailOutlineBlack}
        titleContact="Contato"
        labelContact="Para solicitações de imprensa, entre em contato com: comunicacao@ligainvest.com.br"
        error=""
        loading={false}
    />
 * @param title atributo do tipo string.
 * @param label atributo do tipo string.
 * @param iconMail atributo do tipo string. (Icone)
 * @param titleContact atributo do tipo string.
 * @param labelContact atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function ContactCard({
  error = "",
  loading = false,
  className,
  dataComponent = "ContactCard",
  title,
  label,
  iconMail,
  titleContact,
  labelContact,
  dataTestId,
}: IContactCard) {
  const inspectClassName = classNames("ContactCard-Institutional", className);
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            dataTestId={dataTestId}
          ></Box>
        );
      }
      if (error) {
        return <Text dataTestId={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          <Box className="ds-header">
            {title && <h2 className="ds-title">{title}</h2>}
            {label && <Text className="ds-label">{label}</Text>}
          </Box>
          <Box className="ds-footer">
            {iconMail && (
              <Box className="ds-container-icon">
                <Image src={iconMail} className="ds-icon" />
              </Box>
            )}
            {titleContact && (
              <Text className="ds-title-contact">{titleContact}</Text>
            )}
            {labelContact && (
              <Box className="ds-label-contact">{labelContact}</Box>
            )}
          </Box>
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      iconMail,
      inspectClassName,
      label,
      labelContact,
      title,
      titleContact,
    ]
  );

  return renderContent(error, loading);
}
