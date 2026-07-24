import { PointerDown } from "@laevateinn/temple/picpay";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import classNames from "classnames";
import "./styles.less";
import { INavbarItem } from "./types";
export * from "./types";

/**
 * NavbarItem
 * @example
 *    <NavbarItem
        item="Bolsa Brazuca"
        itemContent={<Box>content</Box>}
        hasIcon={true}
        iconFill="#fff"
        color='#000'
      />
 * @param loading atributo do tipo boolean.
 * @param hasIcon atributo do tipo boolean.
 * @param iconFill atributo do tipo string.
 * @param item atributo do tipo ReactNode.
 * @param itemContent atributo do tipo ReactNode.
 * @param color atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function NavbarItem({
  className,
  dataComponent = "NavbarItem",
  hasIcon,
  item,
  itemContent,
  loading,
  iconFill = "#000",
  color,
  dataTestId,
  ...props
}: INavbarItem) {
  const inspectClassName = classNames(
    "NavbarItem-Phoenix",
    { loading },
    className
  );

  const renderIcon = () => {
    return <PointerDown.Web className="ds-navbar-icon" fill={iconFill} />;
  };

  return (
    <NavigationMenuPrimitive.Item
      data-component={dataComponent}
      className={inspectClassName}
      data-testid={dataTestId}
    >
      <NavigationMenuPrimitive.Trigger
        className="ds-navbar-item-trigger"
        style={{ color }}
        {...props}
      >
        {item}
        {hasIcon && renderIcon()}
      </NavigationMenuPrimitive.Trigger>
      {itemContent && (
        <NavigationMenuPrimitive.Content className="ds-navbar-item-content">
          {itemContent}
        </NavigationMenuPrimitive.Content>
      )}
    </NavigationMenuPrimitive.Item>
  );
}
