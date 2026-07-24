import { CalendarData } from "@laevateinn/temple/liga";
import React, { forwardRef, useCallback } from "react";
import { DateRangePicker } from "rsuite";
import { PickerHandle } from "rsuite/esm/Picker";
import { Box } from "../../../src/components/primitives/Box";
import { Skeleton } from "../../../src/components/primitives/Skeleton";
import { Text } from "../../../src/components/primitives/Text";
import "./styles.less";
import { CalendarLocaleType, IDatePicker } from "./types";
export * from "./types";

const customIcon = () => <CalendarData.Web height={20} width={20} />;

/**
* DatePicker
* @example
*   <DatePicker
     value={value}
     onChange={onChange}
     ref={ref}
    />
*@param error atributo do tipo string. Valor padrão: ''
*@param loading atributo do tipo boolean
*@param appearance	atributo do tipo select. Valores: 'default' | 'subtle' ('default'). Define aparência do Picker.
*@param block	atributo do tipo boolean.
*@param caretAs atributo do tipo React.ElementType. Renderiza o ícone no input.
*@param character	atributo do tipo string (' ~ '). Separa as duas datas.
*@param cleanable	atributo do tipo boolean.
*@param defaultCalendarValue	atributo do tipo ValueType. Data padrão do painel do calendário.
*@param defaultOpen	atributo do tipo boolean.
*@param defaultValue atributo do tipo ValueType para definir o valor default.
*@param disabled atributo do tipo boolean.
*@param disabledDate	atributo do tipo DisabledDateFunction. Desabilita a data.
*@param editable	atributo do tipo boolean.
*@param format	atributo do tipo string ('yyyy-MM-dd'). Formatação da data.
*@param hoverRange	atributo do tipo select: 'week', 'month' or (date: Date) => ValueType. O intervalo de datas que será selecionado quando você clicar na data
*@param isoWeek	atributo do tipo boolean ISO 8601 standard. Cada semana do calendário começa na segunda-feira e domingo no sétimo dia
*@param limitEndYear	atributo do tipo number (1000). Define o limite inferior do ano disponível em relação à data de seleção atual.
*@param locale	atributo do tipo CalendarLocaleType. Define os textos de local.
*@param onChange atributo do tipo function.
*@param onClean	atributo do tipo function. (event) => void	Callback disparado quando valor limpa.
*@param onClose	atributo do tipo function. Callback disparado quando componente fecha.
*@param onEnter	atributo do tipo function. Callback disparado antes da transição da sobrepopsição .
*@param onEntered	atributo do tipo function. Callback disparado depois que finaliza a transição no overlay.
*@param onEntering	atributo do tipo function. Callback disparado quando começa a transição no overlay.
*@param onExit	atributo do tipo function. Callback disparado logo antes da transição da sobreposição
*@param onExited	atributo do tipo function. Callback disparado depois que a sobreposição terminar de fazer a transição
*@param onExiting	atributo do tipo function. Callback disparado quando a sobreposição começa a fazer a transição
*@param onOk	atributo do tipo function. (value: ValueType) => void	Callback disparado quando o botão "Ok" é clicado.
*@param onOpen	atributo do tipo function. Callback disparado quando componente é aberto.
*@param onSelect	atributo do tipo function. (date:Date) => void	Callback disparado quando a data é selecionada.
*@param oneTap	atributo do tipo boolean. Se clicar uma vez no intervalo de datas selecionado, pode ser usado com hoverRange
*@param open	atributo do tipo boolean. Para abrir o componente.
*@param placement	atributo do tipo select. Define a posição do componente.
*@param preventOverflow	atributo do tipo boolean.
*@param renderTitle	(date: Date) => ReactNode. Permite renderizar um título customizado.
*@param renderValue	(value: ValueType, format: string) => ReactNode. Renderiza um range de datas customizadas.
*@param showMeridian	atributo do tipo boolea. Mostra o horário no formato de 12 horas.
*@param showOneCalendar	atributo do tipo boolean.
*@param showWeekNumbers	atributo do tipo boolean.
*@param size atributo do tipo select. Valores:	'lg' | 'md' | 'sm' | 'xs' 'md'.
*@returns retorna um JSX.Element.
*/

export const DatePicker = forwardRef(
  (
    {
      error = "",
      loading = false,
      dataComponent = "DatePicker",
      locale = CalendarLocaleType,
      caretAs = customIcon,
      placeholder = "Filtre por data",
      ...props
    }: IDatePicker,
    ref?: React.Ref<PickerHandle> | undefined
  ) => {
    const renderContent = useCallback(
      (error: string, loading: boolean) => {
        if (loading) {
          return (
            <Box data-component={dataComponent}>
              <Skeleton height={42} width={174} borderRadius={16} />
            </Box>
          );
        }
        if (error) {
          return <Text>{error}</Text>;
        }
        return (
          <DateRangePicker
            data-component={dataComponent}
            {...props}
            appearance="default"
            placeholder={placeholder}
            showOneCalendar
            locale={locale}
            showWeekNumbers={false}
            isoWeek
            editable={false}
            caretAs={caretAs}
            ref={ref}
          />
        );
      },
      [caretAs, dataComponent, locale, placeholder, props, ref]
    );

    return renderContent(error, loading);
  }
);
