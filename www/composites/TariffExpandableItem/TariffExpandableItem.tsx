import classNames from "classnames";
import { motion } from "framer-motion";
import { useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ITariffExpandableItem } from "./types";
export * from "./types";

/**
 * TariffExpandableItem
 * @example
 * <TariffExpandableItem {...args}>
        <Box
          style={{
            gap: 10,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr)",
            marginTop: 16,
          }}
        >
          <ChildrenTariffExpandable
            title="Lote Padrão (100)"
            description="Taxa Zero"
          />
          <ChildrenTariffExpandable
            title="Lote Fracionário (1)"
            description="Taxa Zero"
          />
          <ChildrenTariffExpandable
            title="Imposto"
            description="15% a 20%*"
            condition="*Com isenção de ganhos até R$ 20.000"
          />
        </Box>
      </TariffExpandableItem>
 * @param title titulo em negrito.
 * @param taxZero se passado, mostra informativo da taxa.
 * @param description informativo sobre o assunto.
 * @param children renderiza ReactNode (sugestão: utilizar o componente ChildrenTariffExpandable).
 * @returns retorna um JSX.Element.
 */

export function TariffExpandableItem({
  dataComponent = "TariffExpandableItem",
  className,
  title,
  description,
  taxZero,
  children,
  iconArrow,
}: ITariffExpandableItem) {
  const inpectClassName = classNames(
    "TariffExpandableItem-Institutional",
    className
  );
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Box data-component={dataComponent} className={inpectClassName}>
      <Box className="ds-header">
        <Box className="ds-header-left">
          <h3>{title}</h3>
          {taxZero && (
            <Box className="ds-header-tax">
              <Text>{taxZero}</Text>
            </Box>
          )}
        </Box>
        <motion.img
          animate={{
            rotate: isOpen ? "180deg" : "0deg",
            transition: { type: "spring", bounce: 0 },
          }}
          src={iconArrow}
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        />
      </Box>
      <motion.div
        animate={{
          opacity: isOpen ? 1 : 0,
          transition: { duration: 0.3 },
        }}
        initial={{
          opacity: 0,
        }}
      >
        <motion.div
          animate={isOpen ? "open" : "closed"}
          variants={{
            open: {
              display: "block",
              height: "auto",
              transition: {
                duration: 0.2,
              },
            },
            closed: {
              display: "none",
              height: 0,
              transition: {
                duration: 0.3,
                delay: 0.1,
              },
            },
          }}
          initial={{
            height: 0,
          }}
        >
          <Text className="ds-description-tariff-expandable-item">
            {description}
          </Text>
          {children}
        </motion.div>
      </motion.div>
    </Box>
  );
}
