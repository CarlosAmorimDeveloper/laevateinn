import {
  CalendarLocale,
  CalendarProps,
  DateRangePickerLocale,
  DateRangePickerProps,
} from "rsuite";
import { PickerHandle } from "rsuite/esm/Picker";
import { DateUtils } from "rsuite/esm/utils";

export type {
  CalendarLocale,
  DateRangePickerLocale,
  CalendarProps,
  PickerHandle,
};
export { DateUtils };

export interface IDatePicker extends DateRangePickerProps {
  loading?: boolean;
  dataComponent?: string;
  error?: string;
}

export const CalendarLocaleType = {
  sunday: "DOM",
  monday: "SEG",
  tuesday: "TER",
  wednesday: "QUA",
  thursday: "QUI",
  friday: "SEX",
  saturday: "SAB",
  ok: "OK",
  today: "Hoje",
  yesterday: "Ontem",
  hours: "horas",
  minutes: "minutos",
  seconds: "segundos",
  formattedMonthPattern: "MMMM yyyy",
  formattedDayPattern: "dd MMM yyyy",
};
