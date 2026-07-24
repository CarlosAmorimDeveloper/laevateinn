import * as Popover from "@radix-ui/react-popover";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { TooltipProps } from "../../../types/Tooltip";
import "./styles.less";

/**
 * Tooltip
 * @example
 *   <Tooltip
      childrenTrigger={
        <ButtonPrimary style={{ marginBottom: 8 }}>
        Usar todo o saldo disponível
      </ButtonPrimary>}
      childrenContent={
        <span style={{ color: "white" }}>
        Invista na maior quantidade de cotas que o seu saldo permite.
        </span>}
     />
 * @param className atributo do tipo string.
 * @param dataTestId atributo do tipo string.
 * @param dataComponent atributo do tipo string.
 * @param childrenContent atributo do tipo ReactNode.
 * @param childrenTrigger atributo do tipo ReactNode.
 * @param defaultOpen atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */

export function Tooltip({
  className,
  dataTestId,
  dataComponent = "Tooltip",
  defaultOpen = false,
  childrenContent,
  childrenTrigger,
}: TooltipProps) {
  const inspectClassName = classNames("Tooltip", className);
  const renderContent = useCallback(() => {
    return (
      <Box
        className={inspectClassName}
        data-component={dataComponent}
        data-testid={dataTestId}
      >
        <Popover.Root defaultOpen={defaultOpen}>
          <Popover.Trigger className="ds-popover-trigger">
            {childrenTrigger}
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Content
              /**
               * O estilo tem que ser inline, pois sem com className o componente some.
               */
              style={{
                maxWidth: 301,
                padding: 16,
                borderRadius: 12,
                background: "black",
                display: "inline-flex",
              }}
            >
              {childrenContent}
              <Popover.Arrow height={8} width={16} fill="black" />
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      </Box>
    );
  }, [
    childrenContent,
    childrenTrigger,
    dataComponent,
    dataTestId,
    defaultOpen,
    inspectClassName,
  ]);

  return renderContent();
}
