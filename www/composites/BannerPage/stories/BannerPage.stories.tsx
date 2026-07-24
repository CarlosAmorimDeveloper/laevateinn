import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import mockedFloatImage from "../../../../src/assets/images/floatImage.png";
import mockedImage from "../../../../src/assets/images/image.png";
import { Heading } from "../../Heading";
import { BannerPage, BannerPageProps } from "../BannerPage";

export default {
  title: "Layout/Institucional/BannerPage",
  component: BannerPage,
  args: {
    imageUrl: mockedImage,
    floatImageUrl: mockedFloatImage,
    contentPosition: "RIGHT",
    children: (
      <Heading
        description="Investir pode ser mais simples do que você imagina e estamos aqui para te ajudar nesta jornada"
        descriptionAlign="start"
        descriptionFontSize={20}
        textSpacing={24}
        themeMode="dark"
        title="Aqui não tem complicação"
        titleAlign="start"
        titleFontSize={48}
      />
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
          <Title>BannerPage</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  } as Meta<BannerPageProps>,
};

const Template: ComponentStory<typeof BannerPage> = (args) => (
  <BannerPage {...args} />
);

export const Default = Template.bind({});
