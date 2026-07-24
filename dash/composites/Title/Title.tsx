import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ITitle } from "./types";
export * from "./types";

/**
 * Title
 * @example
 *   <Title
        title="Contas Liga"
        alignChildren="space-between"
      >
        <Image src={Edit} />
      </Title>
 * @param error atributo do tipo string. Valor padrão: ''
 * @param children atributo do tipo ReactNode
 * @param alignChildren alinhamento do filho em relação ao titulo.
 * @returns retorna um JSX.Element.
 */

export function Title({
  title,
  className,
  dataComponent = "Title",
  children,
  alignChildren = "space-between",
  dataTestId,
}: ITitle) {
  const inspectClassName = classNames("Title-Dash", alignChildren, className);

  return (
    <Box
      className={inspectClassName}
      data-component={dataComponent}
      data-testid={dataTestId}
    >
      <Text className="ds-title">{title}</Text>
      {children}
    </Box>
  );
}
