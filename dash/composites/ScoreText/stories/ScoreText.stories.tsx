import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { IScoreText, ScoreText } from "../ScoreText";

export default {
  title: "Layout/Dash/ScoreText",
  component: ScoreText,
  args: {
    loading: false,
    score: "one-star",
    title: "US Person",
    error: "",
  },
  argTypes: {
    score: {
      control: {
        type: "radio",
        options: [
          "none-stars",
          "one-star",
          "two-stars",
          "three-stars",
          "four-stars",
          "all-stars",
        ],
      },
    },
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ScoreText</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IScoreText>;

const Template: ComponentStory<typeof ScoreText> = (args) => (
  <ScoreText {...args} />
);

export const Default = Template.bind({});
