import classNames from "classnames";
import { useCallback, useState } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { ArrowRightBlack } from "../../Icons";
import "./styles.less";
import { ICardInformation } from "./types";
export * from "./types";

/**
 * CardInformation
 * @example
 *   <CardInformation
      loading={false}
      title="Comece a investir com pouca grana"
      description=
        "Com apenas R$5 você investe e vira sócio de grandes marcas. Bora Investir!"
      subDescription={
          <Button
            mode="tertiary"
            href=""
            style={{ display: "flex", alignItems: "center", paddingLeft: 0 }}
            onClick={() => alert("Clique Abrir sua conta")}
          >
            <Text style={{ fontWeight: "600", fontSize: 16 }}>
                Abrir sua conta
            </Text>
            <Image
              src={ArrowRightBlack}
              style={{
                marginLeft: 8,
                height: 20,
                width: 20,
                alignSelf: "center",
              }}
            />
          </Button>
        }
      onClick={() => alert("click")}
      href=""
      iconSelectedName={ChartBoxPlusOutlineGreen}
      iconName={ChartBoxPlusOutline}
    />
 * @param description atributo do tipo string.
 * @param href atributo do tipo string.m
 * @param iconName atributo do tipo string.
 * @param iconSelectedName atributo do tipo string.
 * @param loading atributo do tipo boolean.
 * @param onClick atributo do tipo function.
 * @param subDescription atributo do tipo ReactNode.
 * @param title atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function CardInformation({
  className,
  dataComponent = "CardInformation",
  description = "Com apenas R$5 você investe e vira sócio de grandes marcas. Bora Investir!",
  iconName = ArrowRightBlack,
  iconSelectedName,
  loading = false,
  subDescription,
  title = "Comece a investir com pouca grana",
  onClick,
  dataTestId,
}: ICardInformation) {
  const inspectClassName = classNames(
    "CardInformation-Institutional",
    { loading },
    className
  );

  const [selectedIcon, setSelectedIcon] = useState(iconName);

  const [isSelected, setIsSelected] = useState(false);

  const renderContent = useCallback(
    (loading: boolean) => {
      const iconWrapperStyle = {
        backgroundColor: isSelected ? "#FFFFFF" : "#E4E4E4",
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: isSelected ? "#E4E4E4" : "transparent",
      };

      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            data-testid={dataTestId}
          >
            <Skeleton className="ds-card-information-skeleton-icon" />
            <Skeleton className="ds-card-information-skeleton-title" />
            <Skeleton className="ds-card-information-skeleton-description" />
          </Box>
        );
      }

      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
          onMouseOver={() => {
            setSelectedIcon(iconSelectedName);
            setIsSelected(true);
          }}
          onMouseOut={() => {
            setSelectedIcon(iconName);
            setIsSelected(false);
          }}
        >
          <Box
            className="ds-card-information-icon-wrapper"
            style={iconWrapperStyle}
          >
            <Image src={selectedIcon} className="ds-card-information-icon" />
          </Box>

          {Boolean(title) && (
            <h3 className="ds-card-information-title">{title}</h3>
          )}

          {Boolean(description) && (
            <Box className="ds-card-information-description">{description}</Box>
          )}
          {subDescription}
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      description,
      iconName,
      iconSelectedName,
      inspectClassName,
      isSelected,
      selectedIcon,
      subDescription,
      title,
    ]
  );

  return renderContent(loading);
}
