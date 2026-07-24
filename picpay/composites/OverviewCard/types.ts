import { IOverviewContent } from "../OverviewContent/OverviewContent";

export interface IOverviewCard
  extends Omit<
    IOverviewContent,
    "providerLabel" | "onClickSensitiveInfo" | "iconProvider"
  > {}
