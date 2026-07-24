import classNames from "classnames";
import { useCallback } from "react";
import { StatusTag } from "../../../dash/composites/StatusTag/StatusTag";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { IAttendanceClientItem } from "./types";
export * from "./types";

/**
 * AttendanceClientItem
 * @example
 *   <AttendanceClientItem
        loading= {false}
        error= {""}
        dateLabel= "10/09/2022"
        hourLabel= "13:15"
        attendanceLabel= "Lady Gaga"
        typeLabel= "Reclamação"
        whatLabel= "Abertura de conta"
        problemLabel= "Erro no CPF que não apa..."
        solutionLabel= "Logout/Login no App"
        orderStatusName= "Resolvido"
        orderStatus= "resolved"
    />
 * @param error atributo do tipo string. Valor padrão: ''
 * @param loading atributo do tipo boolean
 * @returns retorna um JSX.Element.
 */

export function AttendanceClientItem({
  error = "",
  loading = false,
  className,
  dataComponent = "AttendanceClientItem",
  dateLabel,
  hourLabel,
  attendanceLabel,
  typeLabel,
  whatLabel,
  problemLabel,
  solutionLabel,
  orderStatus,
  orderStatusName,
  dataTestId,
}: IAttendanceClientItem) {
  const inspectClassName = classNames(
    "AttendanceClientItem-Phoenix",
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
            <Box className="ds-attendance-item-container">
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
          <Box className="ds-attendance-item-container">
            <Box className="ds-attendance-item-opening-box">
              {Boolean(dateLabel) && <Text>{dateLabel}</Text>}
            </Box>
            <Box className="ds-attendance-item-hour-box">
              {Boolean(hourLabel) && <Text>{hourLabel}</Text>}
            </Box>
            <Box className="ds-attendance-item-box">
              {Boolean(attendanceLabel) && <Text>{attendanceLabel}</Text>}
            </Box>
            <Box className="ds-attendance-item-type-box">
              {Boolean(typeLabel) && <Text>{typeLabel}</Text>}
            </Box>
            <Box className="ds-attendance-item-what-box">
              {Boolean(whatLabel) && <Text>{whatLabel}</Text>}
            </Box>
            <Box className="ds-attendance-item-problem-box">
              {Boolean(problemLabel) && <Text>{problemLabel}</Text>}
            </Box>
            <Box className="ds-attendance-item-solution-box">
              {Boolean(solutionLabel) && <Text>{solutionLabel}</Text>}
            </Box>
            <Box className="ds-attendance-item-status-box">
              {Boolean(orderStatusName) && Boolean(orderStatus) && (
                <StatusTag name={orderStatusName} status={orderStatus} />
              )}
            </Box>
          </Box>
        </Box>
      );
    },
    [
      attendanceLabel,
      dataComponent,
      dataTestId,
      dateLabel,
      hourLabel,
      inspectClassName,
      orderStatus,
      orderStatusName,
      problemLabel,
      solutionLabel,
      typeLabel,
      whatLabel,
    ]
  );

  return renderContent(error, loading);
}
