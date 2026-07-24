import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { AboutCompanyDescriptionProps } from "../../../../types/AboutCompanyDescription";
import { AboutCompanyDescription } from "../AboutCompanyDescription";

export default {
  title: "Layout/PicPay/AboutCompanyDescription",
  component: AboutCompanyDescription,
  args: {
    loading: false,
    linesToTruncate: 3,
    moreText: "Mostrar mais",
    lessText: "Mostrar menos",
    children:
      "O LCA Banco Original é ideal para investidores que querem resultados a médio e longo prazo e assim ficarem bem estabilizados financeiramente e felizes.",
  },
  argTypes: {
    loading: {
      control: { type: "boolean" },
    },
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
    iconAbout: { control: { type: null } },
    dataTestId: { control: { type: null } },
  },

  parameters: {
    docs: {
      page: () => (
        <>
          <Title>AboutCompanyDescription</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<AboutCompanyDescriptionProps>;

const Template: ComponentStory<typeof AboutCompanyDescription> = (args) => (
  <AboutCompanyDescription {...args} />
);

export const Default = Template.bind({});
