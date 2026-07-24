import classNames from "classnames";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { TagStatus } from "../TagStatus";
import "./styles.less";
import { ITimeStep } from "./types";

import { ArrowRight } from "@laevateinn/temple/picpay";
import Timeline from "@mui/lab/Timeline";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import Typography from "@mui/material/Typography";
import React, { useCallback } from "react";
export * from "./types";

/**
 * TimeStep
 * @example
 *   <TimeStep
 *    loading={false}
 *    connector={true}
 *    icon={<ArrowRight.Web fill="#333333" />}
 *    status="opened"
 *    statusLabel="Em aberto"
 *    label="14h43 - 14/abr/2022"
 *    onClick={() => alert("Click")}
 *   />
 *
 * @param label atributo do tipo string.
 * @param icon atributo do tipo string, renderize o ícone.
 * @param onClick atributo do tipo MouseEventHandler.
 * @param status atributo do tipo OrderStatus.
 * @param statusLabel atributo do tipo string.
 * @param connector atributo do tipo boolean o conector.
 * @returns retorna um JSX.Element.
 */

export function TimeStep({
  dataComponent,
  label,
  icon = <ArrowRight.Web fill="#333333" />,
  onClick,
  status,
  statusLabel,
  connector,
  loading = false,
  className,
  dataTestId,
}: ITimeStep) {
  const inspectClassName = classNames(
    "TimeStep-Picpay",
    { loading },
    className
  );
  const renderContent = useCallback(() => {
    if (loading) {
      return (
        <Box
          className={inspectClassName}
          data-component={dataComponent}
          data-testid={dataTestId}
        >
          <Skeleton className="ds-timestep-skeleton" />
        </Box>
      );
    }
    return (
      <Box
        className={inspectClassName}
        data-component={dataComponent}
        data-testid={dataTestId}
        onClick={onClick}
      >
        <Timeline className="ds-timeline-wrapper">
          <TimelineItem className="ds-timeline-item">
            <TimelineSeparator>
              <Box className="ds-timelinedot-box">
                <TimelineDot className="ds-timelinedot-background" />
              </Box>
              {Boolean(connector) && (
                <TimelineConnector className="ds-connector-background" />
              )}
            </TimelineSeparator>
            <TimelineContent className="ds-timeline-content">
              <Box className="ds-content">
                <Box>
                  <Typography>
                    {Boolean(status) && (
                      <TagStatus type={status} labelTag={statusLabel} />
                    )}
                  </Typography>
                  {Boolean(label) && (
                    <Typography className="ds-typography-label">
                      {label}
                    </Typography>
                  )}
                </Box>
                <Box className="ds-icon-wrapper">{Boolean(icon) && icon}</Box>
              </Box>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      </Box>
    );
  }, [
    connector,
    dataComponent,
    dataTestId,
    icon,
    inspectClassName,
    label,
    loading,
    onClick,
    status,
    statusLabel,
  ]);
  return renderContent();
}
