import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { ISearchClientHeader } from "./types";
export * from "./types";

/**
 * SearchClientHeader
 * @example
 *   <SearchClientHeader
        account= "Conta Liga"
        client= "Cliente"
        document= "CPF"
        icon= {<ArrowSwapSmall.Web fill="#ababab" width={16} height={16} />}
        onClickClient={() => {}}
        onClickOrigin={() => {}}
        onClickScore={() => {}}
        onClickSince={() => {}}
        onClickAccount={() => {}}
        onClickDocument={() => {}}
        onClickStatus={() => {}}
        origin= "Origem"
        score= "Score"
        since= "Cliente desde"
        status= "Status"
        loading= {false}
        error= ""
    />
 * @param account atributo do tipo string.
 * @param client atributo do tipo string.
 * @param document atributo do tipo string.
 * @param icon atributo do tipo JSX.Element. (Icone)
 * @param onClickAccount atributo do tipo function.
 * @param onClickClient atributo do tipo function.
 * @param onClickDocument atributo do tipo function.
 * @param onClickOrigin atributo do tipo function.
 * @param onClickScore atributo do tipo function.
 * @param onClickSince atributo do tipo function.
 * @param onClickStatus atributo do tipo function.
 * @param origin atributo do tipo string.
 * @param score atributo do tipo string.
 * @param since atributo do tipo string.
 * @param status atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param dataTestId atributo do tipo string
 * @returns retorna um JSX.Element.
 */

export function SearchClientHeader({
  account,
  className,
  client,
  dataComponent = "SearchClientHeader",
  document,
  error = "",
  icon,
  loading = false,
  onClickAccount,
  onClickClient,
  onClickDocument,
  onClickOrigin,
  onClickScore,
  onClickSince,
  onClickStatus,
  origin,
  score,
  since,
  status,
  dataTestId,
}: ISearchClientHeader) {
  const inspectClassName = classNames(
    "SearchClientHeader-Phoenix",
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
            data-testid={dataTestId}
          >
            <Skeleton className="ds-skeleton" />
          </Box>
        );
      }
      if (error) {
        return <Text data-testid={dataTestId}>{error}</Text>;
      }
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          {Boolean(client) && (
            <Box className="ds-box-client">
              <Text>{client}</Text>
              {Boolean(icon) && onClickClient && (
                <Box
                  className="ds-icon"
                  onClick={onClickClient}
                  data-testid="search-client-header-client-click"
                >
                  {icon}
                </Box>
              )}
            </Box>
          )}
          {Boolean(document) && (
            <Box className="ds-box-document">
              <Text>{document}</Text>
              {Boolean(icon) && onClickDocument && (
                <Box
                  className="ds-icon"
                  onClick={onClickDocument}
                  data-testid="search-client-header-document-click"
                >
                  {icon}
                </Box>
              )}
            </Box>
          )}
          {Boolean(since) && (
            <Box className="ds-box-since">
              <Text>{since}</Text>
              {Boolean(icon) && onClickSince && (
                <Box
                  className="ds-icon"
                  onClick={onClickSince}
                  data-testid="search-client-header-since-click"
                >
                  {icon}
                </Box>
              )}
            </Box>
          )}
          {Boolean(account) && (
            <Box className="ds-box-account">
              <Text>{account}</Text>
              {Boolean(icon) && onClickAccount && (
                <Box
                  className="ds-icon"
                  onClick={onClickAccount}
                  data-testid="search-client-header-account-click"
                >
                  {icon}
                </Box>
              )}
            </Box>
          )}
          {Boolean(score) && (
            <Box className="ds-box-score">
              <Text>{score}</Text>
              {Boolean(icon) && onClickScore && (
                <Box
                  className="ds-icon"
                  onClick={onClickScore}
                  data-testid="search-client-header-score-click"
                >
                  {icon}
                </Box>
              )}
            </Box>
          )}
          {Boolean(origin) && (
            <Box className="ds-box-origin">
              <Text>{origin}</Text>
              {Boolean(icon) && onClickOrigin && (
                <Box
                  className="ds-icon"
                  onClick={onClickOrigin}
                  data-testid="search-client-header-origin-click"
                >
                  {icon}
                </Box>
              )}
            </Box>
          )}
          {Boolean(status) && (
            <Box className="ds-box-status">
              <Text>{status}</Text>
              {Boolean(icon) && onClickStatus && (
                <Box
                  className="ds-icon"
                  onClick={onClickStatus}
                  data-testid="search-client-header-status-click"
                >
                  {icon}
                </Box>
              )}
            </Box>
          )}
        </Box>
      );
    },
    [
      account,
      client,
      dataComponent,
      dataTestId,
      document,
      icon,
      inspectClassName,
      onClickAccount,
      onClickClient,
      onClickDocument,
      onClickOrigin,
      onClickScore,
      onClickSince,
      onClickStatus,
      origin,
      score,
      since,
      status,
    ]
  );

  return renderContent(error, loading);
}
