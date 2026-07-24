import classNames from "classnames";
import { motion } from "framer-motion";
import { ReactNode, useCallback, useEffect, useState } from "react";
import { Button } from "../../../dash/composites/Button/Button";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Link } from "../../../src/components/primitives/Link/Link";
import { LogoGreen, PointerDownBlack, PointerDownWhite } from "../../Icons";
import "./styles.less";
import { IHeader, IITemHeaderData } from "./types";
export * from "./types";
/**
 * Header
 * @example
 * <Box style={{ position: "fixed", width: "95vw", top: 0 }}>
           <Header
            getIndexChildren={(a: any) => setIndexChildren(a)}
            data={dataHeader}
            buttonOpenAccount=""
            buttonOpenAccountLabel="Seja um dos primeiros"
          >
            {indexChildren.title === "Investimentos" && (
              <>
                {window.innerWidth < 1190 ? (
                  <Box style={{ marginLeft: 32, color: "#000" }}>
                    <Text>Renda fixa</Text>
                    <Text>CDB</Text>
                    <Text>LCI e LCA</Text>
                    <Text>CRI e CRA</Text>
                    <Text>Tesouro direto</Text>
                  </Box>
                ) : (
                  <ItemHeader title="Bolsa Brazuca">
                    <Box style={{ color: "#000" }}>
                      <Text
                        style={{
                          fontWeight: 700,
                          marginBottom: 24,
                        }}
                      >
                        Renda fixa
                      </Text>
                      <Text>CDB</Text>
                      <Text>LCI e LCA</Text>
                      <Text>CRI e CRA</Text>
                      <Text>Tesouro direto</Text>
                    </Box>
                  </ItemHeader>
                )}
              </>
            )}
            {indexChildren.title === "Como investir" && (
              <ItemHeader title="Como investir">
                <Box style={{ color: "#000" }}>
                  <Text style={{ fontWeight: 700, marginBottom: 24 }}>
                    Bolsa Brazuca
                  </Text>
                  <Text>CDB</Text>
                  <Text>LCI e LCA</Text>
                  <Text>CRI e CRA</Text>
                  <Text>Tesouro direto</Text>
                </Box>
              </ItemHeader>
            )}
          </Header>
        </Box>
        <HeaderImage src={Banner}>
          <Box style={{ marginTop: 250, marginLeft: 135, width: 578 }}>
            <Heading
              title="É diferente, e vai mudar seu jeito de investir"
              description="A Liga é uma plataforma de investimentos feita todos, simples e que vai te ajudar a lidar melhor com seu dinheiro."
              descriptionAlign="left"
            />
            <Button
              mode="primary"
              href=""
              style={{ maxWidth: 250, marginTop: 40 }}
            >
              Seja um dos primeiros
            </Button>
          </Box>
        </HeaderImage>
        </Box>
 * @param data renderiza data no formato IITemHeaderData.
 * @param children componente a ser renderizado quando o item possuir Dropdown.
 * @param buttonOpenAccountLabel label para o botão de abrir conta.
 * @param buttonOpenAccount URL para o botão abrir conta.
 * @returns retorna um JSX.Element.
 */

export function Header({
  dataComponent = "Header",
  className,
  children,
  data,
  buttonOpenAccount,
  buttonOpenAccountLabel,
  dataTestId,
  getIndexChildren = (item: IITemHeaderData) => {},
}: IHeader) {
  const [animation, setAnimation] = useState("animation");
  const [isSelected, setIsSelected] = useState(data[0]);
  const [inHover, setInHover] = useState(false);
  const [showToggle, setShowToggle] = useState(false);
  const [scroll, setScroll] = useState(false);
  const inpectClassName = classNames(
    "Header-Institutional",
    { scroll },
    className
  );
  const inpectAnimatedClassName = classNames("menu-section", animation);
  const inpectToggleClassName = classNames("ds-toggle-one", {
    scroll,
    showToggle,
  });

  const widthScreen = window.innerWidth; //captura o tamanho da janela do navegador aberta.
  const sizeMin = 1195; //tamanho para que ocorra a transição para mobile (obs: também alterar no @media do css)

  useEffect(() => {
    if (showToggle === false) {
      setAnimation("close");
    } else {
      setAnimation("animation");
    }
    window.addEventListener("scroll", listenScrollEvent);
  }, [showToggle, scroll]);

  function listenScrollEvent() {
    if (window.scrollY > 60) {
      setScroll(true);
    } else {
      setScroll(false);
    }
  }

  const renderColorImage = useCallback(
    (imgBlack: string, imgWhite: string, className?: string) => {
      if (widthScreen <= sizeMin && showToggle) {
        return <Image src={imgBlack} className={className} />;
      }
      if (scroll) {
        return <Image src={imgBlack} className={className} />;
      }
      return <Image src={imgWhite} className={className} />;
    },
    [scroll, showToggle, widthScreen]
  );

  const renderItems = useCallback(
    (children: ReactNode, item: IITemHeaderData) => {
      const itemSelected = item === isSelected;

      if (item.image) {
        return (
          <Box className="ds-image-logo">
            <Link href={item.href} className="ds-link-logo">
              <Image src={LogoGreen} />
            </Link>
            <Box className="ds-section-logo">
              <Button
                href={item.href}
                mode="tertiary"
                className={itemSelected ? "ds-button-selected" : "ds-logo-home"}
              >
                {item.title}
              </Button>
              {itemSelected && (
                <motion.div className="selected" layoutId="selected" />
              )}
            </Box>
          </Box>
        );
      }
      if (item.hasDropdown) {
        return (
          <>
            <motion.div
              className={
                itemSelected && inHover
                  ? "ds-menu-hover"
                  : "ds-menu-hover-closed"
              }
              // onHoverStart={() => {
              //   setInHover(true);
              // }}
              // onHoverEnd={() => setInHover(false)}
              onClick={() => setInHover(!inHover)}
            >
              <Button
                href={item.href}
                mode="tertiary"
                className={
                  widthScreen < sizeMin && itemSelected && inHover
                    ? "ds-button-selected"
                    : "ds-button"
                }
              >
                {item.title}
                {renderColorImage(
                  PointerDownBlack,
                  PointerDownWhite,
                  "ds-icon-dropdown"
                )}
              </Button>

              <motion.div
                animate={itemSelected && inHover ? "open" : "closed"}
                className="ds-animated-box"
                variants={{
                  open: {
                    opacity: 1,
                    height: "auto",
                    transition: { duration: 0.3 },
                  },
                  closed: {
                    opacity: 0,
                    height: 0,
                    transition: { duration: 0.2 },
                    display: "none",
                  },
                }}
              >
                <Box className="ds-container-children">{children}</Box>
              </motion.div>
            </motion.div>

            {itemSelected && (
              <motion.div className="selected" layoutId="selected" />
            )}
          </>
        );
      }
      return (
        <>
          <Button
            href={item.href}
            mode="tertiary"
            className={
              widthScreen < sizeMin && itemSelected
                ? "ds-button-selected"
                : "ds-button"
            }
          >
            {item.title}
          </Button>
          {itemSelected && (
            <motion.div className="selected" layoutId="selected" />
          )}
        </>
      );
    },
    [inHover, isSelected, renderColorImage, widthScreen]
  );

  const menuToggleMobile = useCallback(() => {
    return (
      <Box className="menu-toggle">
        <Image src={LogoGreen} />
        <Box className="icon-toggle" onClick={() => setShowToggle(!showToggle)}>
          <motion.div
            className={inpectToggleClassName}
            animate={{
              rotate: showToggle ? "45deg" : 0,
              translateY: showToggle ? "6px" : 0,
              transition: { type: "spring", bounce: 0, duration: 0.3 },
            }}
          />
          <motion.div
            className={inpectToggleClassName}
            animate={{
              opacity: showToggle ? 0 : 1,
            }}
          />
          <motion.div
            className={inpectToggleClassName}
            animate={{
              rotate: showToggle ? "-45deg" : 0,
              translateY: showToggle ? "-10px" : 0,
              transition: { type: "spring", bounce: 0, duration: 0.3 },
            }}
          />
        </Box>
      </Box>
    );
  }, [inpectToggleClassName, showToggle]);

  const renderNavigator = () => (
    <nav className={"ds-navigation"}>
      <ul className="ds-navigation-ul">
        {data.map((item) => (
          <li
            className={"ds-li"}
            key={item.title}
            onClick={() => setIsSelected(item)}
            onMouseOver={() => {
              // item.hasDropdown && setIsSelected(item);
              item.hasDropdown && getIndexChildren(item);
              setIsSelected(item);
            }}
          >
            {renderItems(children, item)}
          </li>
        ))}
      </ul>
      <Box className="ds-button-account">
        <Button href={buttonOpenAccount} mode="primary">
          {buttonOpenAccountLabel}
        </Button>
      </Box>
    </nav>
  );

  return (
    <Box
      data-component={dataComponent}
      className={inpectClassName}
      data-testid={dataTestId}
    >
      {/* menuToggleMobile = renderiza os icones de menu e X apenas para tela pequena */}
      {menuToggleMobile()}
      {/* motion responsavel por aplicar uma opacidade mais escura sob a tela com o menu de tela pequena exibida */}
      <motion.div
        className="ds-menu-absolute-background"
        animate={{ opacity: showToggle ? 0.6 : 0 }}
        onClick={() => setShowToggle(false)}
      />
      <Box className={inpectAnimatedClassName}>{renderNavigator()}</Box>
    </Box>
  );
}
