import { ArrowRight } from "@laevateinn/temple/picpay";
import React from "react";
import { ITimeStep } from "./types";

export const TimeStepData: ITimeStep[] = [
  {
    loading: false,
    connector: true,
    icon: <ArrowRight.Web fill="#333333" />,
    status: "canceled",
    statusLabel: "Cancelado",
    label: "14h30 - 14/abr/2022",
    onClick: () => alert("Click"),
  },
  {
    loading: false,
    connector: true,
    icon: <ArrowRight.Web fill="#333333" />,
    status: "opened",
    statusLabel: "Em aberto",
    label: "14h43 - 14/abr/2022",
    onClick: () => alert("Click"),
  },
  {
    loading: false,
    connector: true,
    icon: <ArrowRight.Web fill="#333333" />,
    status: "partial-executed",
    statusLabel: "Parcial. executada",
    label: "14h48 - 14/abr/2022",
    onClick: () => alert("Click"),
  },
  {
    loading: false,
    connector: false,
    icon: <ArrowRight.Web fill="#333333" />,
    status: "execute",
    statusLabel: "Executada",
    label: "14h50 - 14/abr/2022",
    onClick: () => alert("Click"),
  },
];
