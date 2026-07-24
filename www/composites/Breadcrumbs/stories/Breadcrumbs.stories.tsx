import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Link } from "react-router-dom";
import { Breadcrumbs, BreadcrumbsProps } from "../Breadcrumbs";

export default {
  title: "Layout/Institucional/Breadcrumbs",
  component: Breadcrumbs,
  args: {
    children: (
      <Breadcrumbs>
        <Link to="/route">Lorem</Link>
        <Link to="/route2">Ipsum</Link>
        <Link to="/route3">Dolor sit amet</Link>
      </Breadcrumbs>
    ),
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>Breadcrumbs</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<BreadcrumbsProps>;

const Template: ComponentStory<typeof Breadcrumbs> = (args) => (
  <Breadcrumbs {...args} />
);

export const Default = Template.bind({});
