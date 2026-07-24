import classNames from "classnames";
import { useCallback } from "react";

import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IAttendanceClientHeader } from "./types";

export * from "./types";

/**
 * AttendanceClientHeader
 * @example
 *   <AttendanceClientHeader
        attendanceTitle= "Atendimento"
        hourTitle= "Hora"
        iconPointer= {<VectorVertical.Web fill="#ababab" width={6} height={12} />}
        onClickPointer= {() => {}}
        openingTitle= "Abertura"
        problemTitle= "Problema"
        solutionTitle= "Solução"
        statusTitle= "Status"
        typeTitle= "Tipo"
        whatTitle= "O que"
        error= {""}
        loading= {false}
      />
 * @param attendanceTitle atributo do tipo string.
 * @param hourTitle atributo do tipo string.
 * @param iconPointer atributo do tipo JSX.Element. (Icone)
 * @param onClickPointer atributo do tipo function.
 * @param openingTitle atributo do tipo string.
 * @param problemTitle atributo do tipo string.
 * @param solutionTitle atributo do tipo string.
 * @param statusTitle atributo do tipo string.
 * @param typeTitle atributo do tipo string.
 * @param whatTitle atributo do tipo string.
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @param dataTestId atributo do tipo string.
 * @returns retorna um JSX.Element.
 */

export function AttendanceClientHeader({
  attendanceTitle = "",
  className,
  dataComponent = "AttendanceClientHeader",
  error = "",
  hourTitle = "",
  iconPointer = "",
  loading = false,
  onClickPointer,
  openingTitle = "",
  problemTitle = "",
  solutionTitle = "",
  statusTitle = "",
  typeTitle = "",
  whatTitle = "",
  dataTestId,
}: IAttendanceClientHeader) {
  const inspectClassName = classNames(
    "AttendanceClientHeader-Phoenix",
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
            <Box className="ds-attendance-container">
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
              </Box>
              <Box className="ds-skeleton-container">
                <Skeleton className="ds-skeleton" />
              </Box>
            </Box>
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
          <Box className="ds-attendance-container">
            <Box className="ds-attendance-opening-box">
              {Boolean(openingTitle) && <Text>{openingTitle}</Text>}
              {Boolean(iconPointer) && Boolean(onClickPointer) && (
                <Box
                  className="ds-icon"
                  dataTestId="attendance-client-header-click-pointer"
                  onClick={onClickPointer}
                >
                  {iconPointer}
                </Box>
              )}
            </Box>
            <Box className="ds-attendance-hour-box">
              {Boolean(hourTitle) && <Text>{hourTitle}</Text>}
              {Boolean(iconPointer) && Boolean(onClickPointer) && (
                <Box
                  className="ds-icon"
                  dataTestId="attendance-client-header-click-pointer"
                  onClick={onClickPointer}
                >
                  {iconPointer}
                </Box>
              )}
            </Box>
            <Box className="ds-attendance-box">
              {Boolean(attendanceTitle) && <Text>{attendanceTitle}</Text>}
            </Box>
            <Box className="ds-attendance-type-box">
              {Boolean(typeTitle) && <Text>{typeTitle}</Text>}
              {Boolean(iconPointer) && Boolean(onClickPointer) && (
                <Box
                  className="ds-icon"
                  dataTestId="attendance-client-header-click-pointer"
                  onClick={onClickPointer}
                >
                  {iconPointer}
                </Box>
              )}
            </Box>
            <Box className="ds-attendance-what-box">
              {Boolean(whatTitle) && <Text>{whatTitle}</Text>}
              {Boolean(iconPointer) && Boolean(onClickPointer) && (
                <Box
                  className="ds-icon"
                  dataTestId="attendance-client-header-click-pointer"
                  onClick={onClickPointer}
                >
                  {iconPointer}
                </Box>
              )}
            </Box>
            <Box className="ds-attendance-problem-box">
              {Boolean(problemTitle) && <Text>{problemTitle}</Text>}
            </Box>
            <Box className="ds-attendance-solution-box">
              {Boolean(solutionTitle) && <Text>{solutionTitle}</Text>}
              {Boolean(iconPointer) && Boolean(onClickPointer) && (
                <Box
                  className="ds-icon"
                  dataTestId="attendance-client-header-click-pointer"
                  onClick={onClickPointer}
                >
                  {iconPointer}
                </Box>
              )}
            </Box>
            <Box className="ds-attendance-status-box">
              {Boolean(statusTitle) && <Text>{statusTitle}</Text>}
              {Boolean(iconPointer) && Boolean(onClickPointer) && (
                <Box
                  className="ds-icon"
                  dataTestId="attendance-client-header-click-pointer"
                  onClick={onClickPointer}
                >
                  {iconPointer}
                </Box>
              )}
            </Box>
          </Box>
        </Box>
      );
    },
    [
      attendanceTitle,
      dataComponent,
      dataTestId,
      hourTitle,
      iconPointer,
      inspectClassName,
      onClickPointer,
      openingTitle,
      problemTitle,
      solutionTitle,
      statusTitle,
      typeTitle,
      whatTitle,
    ]
  );

  return renderContent(error, loading);
}
