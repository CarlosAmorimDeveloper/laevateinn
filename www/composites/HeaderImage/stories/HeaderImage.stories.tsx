import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { Heading } from "../../Heading";
import { HeaderImage, IHeaderImage } from "../HeaderImage";

export default {
  title: "Layout/Institucional/HeaderImage",
  component: HeaderImage,
  args: {
    src: "https://s3-alpha-sig.figma.com/img/6c94/ec04/40c68ed27a7838d58d059df4ccb94a47?Expires=1667174400&Signature=Tqg5cc8BjWf0Wqq0xBSz9XrrnoifrLLWDsutG6hO1F9je02faLwhWY4ZBM5Ugu5LME3fcxCgW6UebpZi0oo2qMG93fts7JbDGD2fbVrpkPECkzU2-61IFfizK~i4AHA9mnHBQqqbEVXaVYu0LYZiWjM9tRAD8kb7I0I5nn2B68BbbbHPG7EhlJnipE~0d4YlsIy5AryMZUTN5gE8tueAzEJr8OYCelH6p-UpBJaJuBmsXUfAyH9Ym8nuvZi4hCKoNbObWaPNCu~-DuRmExqu8KGwEQEs8ZzlVOg0NrbtO21XREcyp5kChRMFphu83nuuD92AHGRVSnzuFWXx7XVBlw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA",
    children: (
      <Heading
        title="Investimento coletivo na palma da sua mão"
        description="A Liga é uma plataforma de investimentos onde todos investem, crescem, colaborarm e aprendem juntos."
        titleAlign="left"
        descriptionAlign="left"
      />
    ),
  },
  argTypes: {
    children: {
      control: { type: null },
      table: { type: { summary: "ReactNode" } },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>HeaderImage</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<IHeaderImage>;

const Template: ComponentStory<typeof HeaderImage> = (args) => (
  <HeaderImage {...args} />
);

export const Default = Template.bind({});
