import classNames from "classnames";
import { useCallback } from "react";
import { StatusTag } from "../../../dash/composites/StatusTag/StatusTag";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ISearchClientItem } from "./types";
export * from "./types";

/**
 * SearchClientItem
 * @example
 *   <SearchClientItem
      accountBra= "00025-1"
      accountUsd= "10285-3"
      date= "21/Set/2021"
      document= "123.345.567-99"
      iconFlagBra= {FlagBraRounded}
      iconFlagUsd= {FlagUsdRounded}
      iconOption= {DotsVertical}
      iconStar= {RatingFourStars}
      name= "Juliana Almeida Santos"
      note= "4.0"
      onClickOption= {() => {}}
      orderStatus= "active"
      orderStatusName= "Ativo"
      origin= "Liga"
      status= "Arrojado"
      year= "1 ano"
      loading={false}
      error= ""
    />
 * @param accountBra atributo do tipo string.
 * @param accountUsd atributo do tipo string.
 * @param date atributo do tipo string.
 * @param document atributo do tipo string.
 * @param iconFlagBra atributo do tipo string. (Icon)
 * @param iconFlagUsd atributo do tipo string. (Icon)
 * @param iconOption atributo do tipo string. (Icon)
 * @param iconStar atributo do tipo string. (Icon)
 * @param name atributo do tipo string.
 * @param note atributo do tipo string.
 * @param onClickOption atributo do tipo function.
 * @param orderStatus atributo do tipo select.
 * @param orderStatusName atributo do tipo string.
 * @param origin atributo do tipo string.
 * @param status atributo do tipo string.
 * @param year atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function SearchClientItem({
  accountBra,
  accountUsd,
  className,
  dataComponent = "SearchClientItem",
  date,
  document,
  error = "",
  iconFlagBra,
  iconFlagUsd,
  iconOption,
  iconStar,
  loading = false,
  name,
  note,
  onClickOption,
  orderStatus,
  orderStatusName,
  origin,
  status,
  year,
  dataTestId,
}: ISearchClientItem) {
  const inspectClassName = classNames(
    "SearchClientItem-Phoenix",
    { loading },
    className
  );

  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            dataTestId={dataTestId}
          >
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton" />
            </Box>
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton" />
            </Box>
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton" />
            </Box>
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton" />
            </Box>
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton" />
            </Box>
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton" />
            </Box>
            <Box className="ds-skeleton-container">
              <Skeleton className="ds-skeleton" />
              <Box className="ds-box-option">
                <Skeleton width={0} height={0} />
              </Box>
            </Box>
          </Box>
        );
      }
      if (error) {
        return <Text dataTestId={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          dataTestId={dataTestId}
        >
          <Box className="ds-box-name">
            {Boolean(name) && <Text className="ds-title-bold">{name}</Text>}
            {Boolean(status) && (
              <Text className="ds-label-regular">{status}</Text>
            )}
          </Box>
          <Box className="ds-box-doc">
            {Boolean(document) && (
              <Text className="ds-title-regular">{document}</Text>
            )}
          </Box>
          <Box className="ds-box-data-year">
            {Boolean(date) && <Text className="ds-title-bold">{date}</Text>}
            {Boolean(year) && <Text className="ds-label-regular">{year}</Text>}
          </Box>
          <Box className="ds-box-account-bra-usd">
            <Box className="ds-box-flag">
              {Boolean(iconFlagBra) && Boolean(accountBra) && (
                <Image src={iconFlagBra} className="ds-icon-flag" />
              )}
              <Text className="ds-title-regular">{accountBra}</Text>
            </Box>
            <Box className="ds-box-flag">
              {Boolean(iconFlagUsd) && Boolean(accountUsd) && (
                <Image src={iconFlagUsd} className="ds-icon-flag" />
              )}
              <Text className="ds-title-regular">{accountUsd}</Text>
            </Box>
          </Box>
          <Box className="ds-box-note">
            {Boolean(note) && Boolean(iconStar) && (
              <Text className="ds-title-regular">{note}</Text>
            )}
            <Image src={iconStar} height={12} width={87} />
          </Box>
          <Box className="ds-box-bank-origin">
            {Boolean(origin) && (
              <Text className="ds-title-regular">{origin}</Text>
            )}
          </Box>
          <Box className="ds-box-tag-status">
            {Boolean(orderStatus) && Boolean(orderStatusName) && (
              <StatusTag name={orderStatusName} status={orderStatus} />
            )}
            {Boolean(iconOption) && Boolean(onClickOption) && (
              <Box className="ds-box-option">
                <Image
                  src={iconOption}
                  className="ds-icon-option"
                  onClick={onClickOption}
                  dataTestId="search-client-item-click"
                />
              </Box>
            )}
          </Box>
        </Box>
      );
    },
    [
      accountBra,
      accountUsd,
      dataComponent,
      dataTestId,
      date,
      document,
      iconFlagBra,
      iconFlagUsd,
      iconOption,
      iconStar,
      inspectClassName,
      name,
      note,
      onClickOption,
      orderStatus,
      orderStatusName,
      origin,
      status,
      year,
    ]
  );

  return renderContent(error, loading);
}
