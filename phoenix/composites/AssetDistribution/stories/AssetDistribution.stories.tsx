import {
  ArgsTable,
  Description,
  Primary,
  Stories,
  Title,
} from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { AssetDistribution, IAssetDistribution } from "..";

export default {
  title: "Layout/HomeBroker/AssetDistribution",
  component: AssetDistribution,
  args: {
    loading: false,
    title: "Ações",
    value: "35",
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AssetDistribution</Title>
          <Description>
            Nesse componente utilizamos outro componente ProgressBar
          </Description>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IAssetDistribution>;

const Template: ComponentStory<typeof AssetDistribution> = (args) => (
  <AssetDistribution {...args} />
);

export const Default = Template.bind({});
