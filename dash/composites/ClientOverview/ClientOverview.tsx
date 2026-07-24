import classNames from "classnames";
import { useCallback } from "react";
import { Box } from "../../../src/components/primitives/Box";
import { Image } from "../../../src/components/primitives/Image";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import { AccountLabel } from "../AccountLabel";
import { Avatar } from "../Avatar";
import { Card } from "../Card/Card";
import { ScoreText } from "../ScoreText";
import { Title } from "../Title";

import "./styles.less";
import { IClientOverview } from "./types";
export * from "./types";

/**
 * ClientOverview
 * @example
 *   <ClientOverview
      labelOverview="Overview"
      urlAvatar={Avatar}
      score="three-stars"
      labelAvatar="US Person"
      name="Juliana Almeida"
      age="34 Anos"
      nationality="Brasileira"
      profile="Perfil Arrojado"
      labelAccount="Conta Liga"
      accountBr="00025-1"
      iconAccountBr={<FlagBraCircle.Web width={16} height={16} />}
      accountUsd="10285-3"
      iconAccountUsd={<FlagUsdCircle.Web width={16} height={16} />}
      labelSince="Cliente desde"
      dateSince="21/09/2021"
      yearSince="1.3 anos"
      labelOrigin="Origem"
      origin="Picpay"
      labelStatus="Status"
      iconEdit={Edit}
      onClickEdit={()=> {}}
      childrenStatus= {<StatusTag name="Ativo" status="active" />}
    />
 * @param labelOverview titulo do card
 * @param urlAvatar atributo do tipo string
 * @param score atributo do tipo Score para a quantidade de estrelas
 * @param labelAvatar atributo do tipo string
 * @param name atributo do tipo string
 * @param nationality atributo do tipo string
 * @param profile atributo do tipo string
 * @param labelAccount atributo do tipo string
 * @param accountBr atributo do tipo string para a conta BR
 * @param iconAccountBr Icone flag
 * @param labelSince atributo do tipo string
 * @param dateSince atributo do tipo string
 * @param labelStatus atributo do tipo string
 * @param iconEdit atributo do tipo string
 * @param onClickEdit onclick para edit
 * @param childrenStatus renderiza um children para campo status.
 * @param error atributo do tipo string
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function ClientOverview({
  error = "",
  loading = false,
  className,
  dataComponent = "ClientOverview",
  labelOverview,
  urlAvatar,
  score,
  labelAvatar,
  name,
  age,
  nationality,
  profile,
  labelAccount,
  accountBr,
  iconAccountBr,
  accountUsd,
  iconAccountUsd,
  labelSince,
  dateSince,
  yearSince,
  labelOrigin,
  origin,
  labelStatus,
  childrenStatus,
  iconEdit,
  onClickEdit,
  dataTestId,
}: IClientOverview) {
  const inspectClassName = classNames("ClientOverview-Dash", className);
  const renderContent = useCallback(
    (error: string, loading: boolean) => {
      if (loading) {
        return (
          <Box
            className={inspectClassName}
            data-component={dataComponent}
            dataTestId={dataTestId}
          >
            <Card className="ds-card">
              <Skeleton width={"100%"} height={157} />
            </Card>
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
          <Card className="ds-card">
            <Title
              title={labelOverview}
              className="ds-title-overcome"
              children={
                <Image
                  src={iconEdit}
                  onClick={onClickEdit}
                  dataTestId="client-overview-click"
                />
              }
            />
            <Box className="ds-section-personal-data">
              <Box className="ds-avatar-name">
                <Box className="ds-section-avatar">
                  <Avatar
                    image={urlAvatar}
                    height={68}
                    width={68}
                    borderRadius={12}
                    className="ds-avatar"
                  />
                  {Boolean(score) && (
                    <ScoreText score={score} className="ds-score" />
                  )}
                  <Text>{labelAvatar}</Text>
                </Box>
                <Box className="ds-section">
                  <Text className="ds-subtitle">{name}</Text>
                  <Box className="ds-label row">
                    {age}
                    <Box className="ds-diviser-circle" />
                    {nationality}
                  </Box>
                  <Text className="ds-profile">{profile}</Text>
                </Box>
              </Box>
              <Box className="ds-diviser" />
              {(Boolean(accountBr) || Boolean(accountUsd)) && (
                <>
                  <Box className="ds-section">
                    <Text className="ds-subtitle">{labelAccount}</Text>
                    <AccountLabel icon={iconAccountBr} title={accountBr} />
                    <AccountLabel icon={iconAccountUsd} title={accountUsd} />
                  </Box>
                  <Box className="ds-diviser" />
                </>
              )}
              {Boolean(dateSince) && (
                <>
                  <Box className="ds-section">
                    <Text className="ds-subtitle">{labelSince}</Text>
                    <Text className="ds-label">{dateSince}</Text>
                    <Text className="ds-label">{yearSince}</Text>
                  </Box>
                  <Box className="ds-diviser" />
                </>
              )}
              {Boolean(origin) && (
                <>
                  <Box className="ds-section">
                    <Text className="ds-subtitle">{labelOrigin}</Text>
                    <Text className="ds-label">{origin}</Text>
                  </Box>
                  <Box className="ds-diviser" />
                </>
              )}
              {Boolean(labelStatus) && (
                <Box className="ds-section last">
                  <Text className="ds-subtitle">{labelStatus}</Text>
                  {childrenStatus}
                </Box>
              )}
            </Box>
          </Card>
        </Box>
      );
    },
    [
      accountBr,
      accountUsd,
      age,
      childrenStatus,
      dataComponent,
      dataTestId,
      dateSince,
      iconAccountBr,
      iconAccountUsd,
      iconEdit,
      inspectClassName,
      labelAccount,
      labelAvatar,
      labelOrigin,
      labelOverview,
      labelSince,
      labelStatus,
      name,
      nationality,
      onClickEdit,
      origin,
      profile,
      score,
      urlAvatar,
      yearSince,
    ]
  );

  return renderContent(error, loading);
}
