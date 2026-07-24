import classNames from "classnames";
import { AnimatePresence } from "framer-motion";
import React, { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { BoxAnimated } from "../../../src/components/primitives/BoxAnimated";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { CheckboxCircle } from "../CheckboxCircle/CheckboxCircle";
import "./styles.less";
import { ISelectionButtonPartner } from "./types";
export * from "./types";
/**
 * SelectionButtonPartner
 * @example
 *  <SelectionButtonPartner
        title={"Pessoa casada"}
        valueCheck={value}
        onChangeCheck={(item) => setValue(item)}
        isPartner={value}
        loading={loading}
        error={error}
      >
        <Box>
          <TextInput
            placeholder={"Nome completo do cônjugue"}
            onChange={setName}
          />
        </Box>
      </SelectionButtonPartner>
 * @param title atributo do tipo string para o texto.
 * @param valueCheck atributo do tipo boolean para o check.
 * @param onChangeCheck atributo do tipo function para o check.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function SelectionButtonPartner({
  dataComponent = "SelectionButtonPartner",
  className,
  error,
  loading = false,
  title,
  valueCheck = false,
  onChangeCheck,
  isPartner,
  children,
  onClick,
  dataTestId,
}: ISelectionButtonPartner) {
  const inspectClassName = classNames(
    "SelectionButtonPartner-Picpay",
    { loading },
    className
  );

  const renderContent = useCallback(
    (loading: boolean | null, title?: string | null) => {
      if (loading) {
        return (
          <Box className={inspectClassName} data-testid={dataTestId}>
            <Skeleton className="ds-loading-content" />
          </Box>
        );
      } else {
        return (
          <AnimatePresence>
            <BoxAnimated
              className={inspectClassName}
              data-component={dataComponent}
            >
              <Box
                data-testid={dataTestId}
                className="ds-select-container"
                onClick={(e) => {
                  onChangeCheck(!valueCheck);
                  if (onClick) {
                    onClick(e);
                  }
                }}
              >
                <CheckboxCircle checked={valueCheck} disabled />
                {Boolean(title) && <Text>{title}</Text>}
              </Box>
              <AnimatePresence>
                <BoxAnimated
                  className="ds-animate-presence-container"
                  initial={{ display: "none", opacity: 0 }}
                  animate={isPartner ? "open" : "closed"}
                  variants={{
                    open: {
                      marginTop: 12,
                      opacity: 1,
                      transition: { duration: 0.3 },
                      display: "block",
                    },
                    closed: {
                      opacity: 0,
                      height: 0,
                      marginTop: 0,
                      transition: { duration: 0.3 },
                      transitionEnd: { display: "none" },
                    },
                  }}
                >
                  {children}
                </BoxAnimated>
              </AnimatePresence>
            </BoxAnimated>
          </AnimatePresence>
        );
      }
    },
    [
      children,
      dataComponent,
      dataTestId,
      inspectClassName,
      isPartner,
      onChangeCheck,
      onClick,
      valueCheck,
    ]
  );
  return (
    <>
      {error ? (
        <Text data-testid={dataTestId}>{error}</Text>
      ) : (
        renderContent(loading, title)
      )}
    </>
  );
}
