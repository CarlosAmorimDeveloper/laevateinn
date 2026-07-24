import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Heading, IHeading } from "../Heading";

export default {
  title: "Layout/Institucional/Heading",
  component: Heading,
  args: {
    title: "É diferente, e vai mudar\nseu jeito de investir",
    descriptionAlign: "start",
    titleAlign: "start",
    description:
      "A Liga é uma plataforma de investimentos feita todos,\nsimples e que vai te ajudar a lidar melhor com seu dinheiro.",
    themeMode: "light",
    descriptionFontSize: 20,
    titleFontSize: 48,
    textSpacing: 24,
    asChild: false,
  },
  argTypes: {
    themeMode: {
      control: { type: "radio" },
      options: ["light", "dark"],
    },
    titleAlign: {
      control: { type: "radio" },
      options: ["start", "end", "left", "right", "center", "justify"],
    },
    descriptionAlign: {
      control: { type: "radio" },
      options: [
        "start",
        "end",
        "left",
        "right",
        "center",
        "justify",
        "match-parent",
      ],
    },
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    backgrounds: {
      default: "liga",
      values: [
        {
          name: "liga",
          value: "rgba(0, 0, 0, 0.6)",
        },
      ],
    },
    docs: {
      page: () => (
        <>
          <Title>Heading</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IHeading>;

const Template: ComponentStory<typeof Heading> = (args) => (
  <Heading {...args} />
);

export const Default = Template.bind({});
