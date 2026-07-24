import { Logo } from "@laevateinn/temple/picpay";
import classNames from "classnames";
import { useCallback, useEffect, useState } from "react";
import { Avatar } from "../../../dash/composites/Avatar";
import { InputSearch } from "../../../dash/composites/InputSearch";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { NavbarItem } from "../NavbarItem";
import { Navbar } from "./index";
import "./stories.less";

export function NavbarState() {
  const [scroll, setScroll] = useState(false);
  const inspectClassName = classNames("NavbarState", { scroll });

  useEffect(() => {
    window.addEventListener("scroll", listenScrollEvent);
  }, [scroll]);

  function listenScrollEvent() {
    if (window.scrollY > 60) {
      setScroll(true);
    } else {
      setScroll(false);
    }
  }

  const renderColor = useCallback(() => {
    if (scroll) {
      return "#000";
    }
    return "#fff";
  }, [scroll]);

  const renderLogo = useCallback(() => {
    if (scroll) {
      return <Image src={Logo.Black} height={48} width={65} />;
    }
    return <Image src={Logo.White} height={48} width={65} />;
  }, [scroll]);

  return (
    <Box className={inspectClassName}>
      <Navbar>
        <Box className="ds-navbar-items-wrapper">
          <NavbarItem item={renderLogo()} />
          <NavbarItem
            item="Bolsa Brazuca"
            itemContent={<Box>Conteudo da Bolsa Brazuca</Box>}
            hasIcon={true}
            iconFill={renderColor()}
            color={renderColor()}
          />

          <NavbarItem
            item="Bolsa Gringa"
            itemContent={<Box>Conteudo da Bolsa Gringa</Box>}
            hasIcon={true}
            iconFill={renderColor()}
            color={renderColor()}
          />

          <NavbarItem
            item="Carteira"
            itemContent={<Box>Conteudo da Carteira</Box>}
            hasIcon={true}
            iconFill={renderColor()}
            color={renderColor()}
          />

          <NavbarItem
            item="Mais"
            itemContent={<Box>Conteudo do Mais</Box>}
            hasIcon={true}
            iconFill={renderColor()}
            color={renderColor()}
          />
        </Box>
      </Navbar>

      <Navbar hasIndicator={false}>
        <Box className="ds-navbar-right-side-wrapper">
          <Box>
            <InputSearch />
          </Box>
          <NavbarItem
            item={<Avatar height={40} width={40} borderRadius={20} />}
            itemContent={<Box>Conteudo do profile card</Box>}
            hasIcon={true}
            iconFill={renderColor()}
            color={renderColor()}
          />
        </Box>
      </Navbar>
    </Box>
  );
}
