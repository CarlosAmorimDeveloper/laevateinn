import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { ButtonReact } from "../../../src/components/primitives/ButtonReact/ButtonReact";
import { Link } from "../../../src/components/primitives/Link/Link";
import "./styles.less";
import { IButton } from "./types";
export * from "./types";

/**
 * Button
 * @example
 * <Button mode='primary' href=''>
      Conteúdo dentro
  </Button>
 * @param mode renderiza estilo do botão.
 * @param href referência a uma URL.
 * @returns retorna um JSX.Element.
 */

export function Button({
  dataComponent = "Button",
  className,
  children,
  disabled,
  mode = "primary",
  href = "",
  isNextJs,
  dataTestId,
  ...props
}: IButton) {
  const inpectClassName = classNames("Button-Dash", mode, className);

  const ButtonComponent = () => (
    <ButtonReact
      data-component={dataComponent}
      className={inpectClassName}
      disabled={disabled}
      dataTestId={dataTestId}
      {...props}
    >
      <Box>{children}</Box>
    </ButtonReact>
  );

  if (isNextJs) {
    return <ButtonComponent {...props} />;
  }
  return (
    <Link href={href} data-testid={dataTestId}>
      <ButtonComponent {...props} />
    </Link>
  );
}
