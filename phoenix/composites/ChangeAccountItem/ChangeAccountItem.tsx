import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { ImageTicker } from "../ImageTicker";
import "./styles.less";
import { IChangeAccountItem } from "./types";
export * from "./types";

/**
 * ChangeAccountItem
 * @example
 *   <ChangeAccountItem
       loading={false}
       selected={false}
       bankName={Banco Original}
       accountLabel={Conta}
       account={12345-6}
       agencyLabel={Agência}
       agency={0001}
       name={Natasha Romanova}
       edit={editar}
       onClickEdit={() => alert("Edit click")}
       icon={<Star.Web height={12} width={12} fill="green" />}
       logo='http://'
       logoFallback='B'
    />
 * @param account atributo do tipo string.
 * @param accountLabel atributo do tipo string.
 * @param agency atributo do tipo string.
 * @param agencyLabel atributo do tipo string.
 * @param bankName atributo do tipo string.
 * @param edit atributo do tipo ReactNode.
 * @param icon atributo do tipo JSX.Element.
 * @param loading atributo do tipo boolean.
 * @param name atributo do tipo string.
 * @param onClickEdit atributo do tipo MouseEventHandler.
 * @param selected atributo do tipo boolean.
 * @param logo atributo do tipo string.
 * @param logoFallback atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function ChangeAccountItem({
  account,
  accountLabel,
  agency,
  agencyLabel,
  bankName,
  className,
  dataComponent = "ChangeAccountItem",
  edit,
  icon,
  loading = false,
  logo,
  name,
  onClickEdit,
  selected,
  logoFallback,
  dataTestId,
}: IChangeAccountItem) {
  const inspectClassName = classNames(
    "ChangeAccountItem-Phoenix",
    { loading, selected },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          data-component={dataComponent}
          className={inspectClassName}
          data-testid={dataTestId}
        >
          <Box className="ds-change-account-content">
            <Box className="ds-change-account-logo-wrapper">
              <Skeleton height={32} width={32} />
            </Box>
            <Box className="ds-change-account-items-wrapper">
              <Box className="ds-change-account-bank-wrapper">
                <Skeleton width={120} />
              </Box>
              <Box className="ds-change-account-container">
                <Box className="ds-change-account-skeleton-wrapper ">
                  <Skeleton width={200} />
                </Box>
              </Box>
              <Box className="ds-change-account-skeleton-container">
                <Skeleton width={160} />
              </Box>
            </Box>
          </Box>
        </Box>
      );
    }

    return (
      <Box
        data-component={dataComponent}
        className={inspectClassName}
        data-testid={dataTestId}
      >
        <Box className="ds-change-account-content">
          <Box className="ds-change-account-logo-wrapper">
            <ImageTicker
              src={logo}
              height={32}
              width={32}
              heightFallback={16}
              widthFallback={16}
              tickerFallback={logoFallback}
            />
          </Box>
          <Box className="ds-change-account-items-wrapper">
            <Box className="ds-change-account-bank-wrapper">
              {Boolean(bankName) && <Text>{bankName}</Text>}
              {Boolean(icon) && icon}
            </Box>
            <Box className="ds-change-account-container">
              <Box className="ds-change-account-agency-wrapper">
                {Boolean(agencyLabel) && (
                  <Text className="ds-change-account-label">{agencyLabel}</Text>
                )}
                {agency && <Text>{agency}</Text>}
              </Box>
              <Box className="ds-change-account-account-wrapper">
                {Boolean(accountLabel) && (
                  <Text className="ds-change-account-label">
                    {accountLabel}
                  </Text>
                )}
                {Boolean(account) && <Text>{account}</Text>}
              </Box>
            </Box>
            {Boolean(name) && <Text>{name}</Text>}
          </Box>
        </Box>
        {Boolean(edit) && onClickEdit && (
          <Text onClick={onClickEdit} className="ds-change-account-edit">
            {edit}
          </Text>
        )}
      </Box>
    );
  }, [
    account,
    accountLabel,
    agency,
    agencyLabel,
    bankName,
    dataComponent,
    dataTestId,
    edit,
    icon,
    inspectClassName,
    loading,
    logo,
    logoFallback,
    name,
    onClickEdit,
  ]);

  return renderContent();
}
