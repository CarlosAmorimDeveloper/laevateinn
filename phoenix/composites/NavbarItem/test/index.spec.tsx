import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import renderer from "react-test-renderer";
import { NavbarItem } from "../NavbarItem";
import { Box } from "../../../../src/components/primitives/Box";

describe("NavbarItembar", () => {
  test("Should render tree of snapshot test in component", () => {
    const tree = renderer
      .create(
        <NavigationMenuPrimitive.Root>
          <NavbarItem
            item="Bolsa Brazuca"
            itemContent={<Box>content</Box>}
            hasIcon={true}
            iconFill="#fff"
            color="#000"
          />
        </NavigationMenuPrimitive.Root>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});
