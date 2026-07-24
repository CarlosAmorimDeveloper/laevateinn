import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { GeneralInformationFixedIncome } from "..";
import { GeneralInformationFixedIncomeProps } from "../../../../types/GeneralInformationFixedIncome";

export default {
  title: "Layout/Picpay/GeneralInformationFixedIncome",
  component: GeneralInformationFixedIncome,
  args: {
    loading: false,
    isFavorite: false,
    priceTitle: "LCA Banco Original",
    price: "R$ 2.165,09",
    fixedIncomePercentage: "IPCA + 13,95%",
    description: "Mínimo pra investir",
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn92d2BEK-dbd5yy2LkGr5Co6TDWcOar-TyS_LQslnqVGkTdUzvuGVvLbF1qOMmDZnsKc&usqp=CAU",
    imageFallback: "LCA Banco Original",
    onHeartClick: () => alert("Heart"),
    onInfoClick: () => alert("Info"),
  },
  argTypes: {
    className: { control: { type: null } },
    dataComponent: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>GeneralInformationFixedIncome</Title>
          <Primary />
          <Stories />
          <ArgsTable story="." />
        </>
      ),
    },
  },
} as Meta<GeneralInformationFixedIncomeProps>;

const Template: ComponentStory<typeof GeneralInformationFixedIncome> = (
  args
) => <GeneralInformationFixedIncome {...args} />;

export const Default = Template.bind({});
