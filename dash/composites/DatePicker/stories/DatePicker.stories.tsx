import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { DatePicker, IDatePicker } from "../DatePicker";
import { CalendarLocaleType } from "../types";

export default {
  title: "Layout/Dash/DatePicker",
  component: DatePicker,
  args: {
    loading: false,
    error: "",
    placeholder: "Filtre por data",
    appearance: "default",
    locale: CalendarLocaleType,
  },
  argTypes: {
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>DatePicker</Title>
          <Description>
            Abaixo são exemplos de props principais do componente, no JSDOC do
            componente tem todas as demais props utilizadas.
          </Description>
          <Description>
            Para mais informaçoes acessar a Lib:
            https://rsuitejs.com/components/date-range-picker/#date-range-picker
          </Description>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IDatePicker>;

const Template: ComponentStory<typeof DatePicker> = (args) => (
  <DatePicker {...args} />
);

export const Default = Template.bind({});
