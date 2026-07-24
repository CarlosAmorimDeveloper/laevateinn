import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { keyframes, styled } from "@stitches/react";
import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import "./styles.less";
import { INavbar } from "./types";
export * from "./types";

/**
 * Navbar
 * @example
 *    <Navbar>
        <Box className="ds-navbar-items-wrapper">
          <NavbarItem item={renderLogo()} />
          <NavbarItem
            item="Bolsa Brazuca"
            itemContent={<Box>oii</Box>}
            hasIcon={true}
            iconFill={renderColor()}
          />

          <NavbarItem
            item="Bolsa Gringa"
            itemContent={<Box>Oiiii2</Box>}
            hasIcon={true}
            iconFill={renderColor()}
          />

          <NavbarItem
            item="Carteira"
            itemContent={<Box>Oiiii2</Box>}
            hasIcon={true}
            iconFill={renderColor()}
          />

          <NavbarItem
            item="Mais"
            itemContent={<Box>Oiiii2</Box>}
            hasIcon={true}
            iconFill={renderColor()}
          />
        </Box>
      </Navbar>
 * @param loading atributo do tipo boolean.
 * @param children atributo do tipo ReactNode.
 * @param hasIndicator atributo do tipo boolean.
 * @returns retorna um JSX.Element.
 */

export function Navbar({
  children,
  className,
  dataComponent = "Navbar",
  loading = false,
  hasIndicator = true,
  dataTestId,
  ...props
}: INavbar) {
  const inspectClassName = classNames("Navbar-Phoenix", className);

  const fadeIn = keyframes({
    from: { opacity: 0 },
    to: { opacity: 1 },
  });

  const fadeOut = keyframes({
    from: { opacity: 1 },
    to: { opacity: 0 },
  });

  const StyledIndicator = styled(NavigationMenuPrimitive.Indicator, {
    height: 5,
    background: "#00CB00",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    bottom: 1,

    "@media (prefers-reduced-motion: no-preference)": {
      transition: "width, transform 250ms ease",
      '&[data-state="visible"]': { animation: `${fadeIn} 200ms ease` },
      '&[data-state="hidden"]': { animation: `${fadeOut} 200ms ease` },
    },
  });

  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box data-component={dataComponent} data-testid={dataTestId}>
          <Skeleton />
        </Box>
      );
    }

    return (
      <NavigationMenuPrimitive.Root
        data-component={dataComponent}
        className={inspectClassName}
        orientation="horizontal"
        data-testid={dataTestId}
        {...props}
      >
        <NavigationMenuPrimitive.List className="ds-navbar-list">
          {children}
        </NavigationMenuPrimitive.List>

        {hasIndicator && <StyledIndicator forceMount />}
      </NavigationMenuPrimitive.Root>
    );
  }, [
    StyledIndicator,
    children,
    dataComponent,
    dataTestId,
    hasIndicator,
    inspectClassName,
    loading,
    props,
  ]);

  return renderContent();
}
