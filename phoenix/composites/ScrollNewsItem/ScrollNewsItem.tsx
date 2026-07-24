import classNames from "classnames";
import { useCallback } from "react";
import { Avatar } from "../../../dash/composites/Avatar";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IScrollNewsItem } from "./types";
const NewsLogo = require("../../../src/assets/images/news_logo.webp");
export * from "./types";

/**
 * ScrollNewsItem
 * @example
 *   <ScrollNewsItem
    loading={false}
    imageTitle=
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm0uIiPPK2cQdmMVDjR_VAUb2GHxnD7GWQmQyzt4qW77LT5bWUUroyVecQ9RaRvU7x9aE&usqp=CAU"
    title="ScrollNewsItem"
    description="RECT11 anuncia devolução dos conjunto de lojas"
    period="Ontem"
    periodDescription="3 min de leitura"
      />
 * @param loading atributo do tipo boolean.
 * @param iconName atributo do tipo string.
 * @param imageTitle atributo do tipo string.
 * @param title atributo do tipo string.
 * @param description atributo do tipo string.
 * @param period atributo do tipo string.
 * @param periodDescription atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function ScrollNewsItem({
  className,
  dataComponent = "ScrollNewsItem",
  loading = false,
  iconName = "",
  imageTitle = "",
  title,
  description,
  period,
  periodDescription,
  dataTestId,
}: IScrollNewsItem) {
  const inspectClassName = classNames(
    "ScrollNewsItem-Phoenix",
    { loading },
    className
  );
  const renderContent = useCallback(
    (loading: boolean) => {
      if (loading) {
        return (
          <Box
            data-component={dataComponent}
            className={inspectClassName}
            dataTestId={dataTestId}
          >
            <Skeleton className="ds-skeleton-icon" />
            <Skeleton className="ds-skeleton-text" />
          </Box>
        );
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          <Box className="ds-box-icon">
            {Boolean(imageTitle) ? (
              <Avatar
                image={imageTitle}
                height={48}
                width={48}
                borderRadius={50}
              />
            ) : (
              <Image src={iconName} height={48} width={48} />
            )}
          </Box>
          <Box className="ds-box-texts">
            {Boolean(title) ? (
              <Text className="ds-title-header">{title}</Text>
            ) : (
              <Image src={NewsLogo} height={24} width={100} />
            )}
            {Boolean(description) && (
              <Text className="ds-description-content">{description}</Text>
            )}
            {Boolean(period) || Boolean(periodDescription) ? (
              <Text className="ds-period-description-footer">
                {period}
                {periodDescription}
              </Text>
            ) : null}
          </Box>
        </Box>
      );
    },
    [
      dataComponent,
      dataTestId,
      description,
      iconName,
      imageTitle,
      inspectClassName,
      period,
      periodDescription,
      title,
    ]
  );

  return renderContent(loading);
}
