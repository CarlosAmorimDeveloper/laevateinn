import { Star } from "@laevateinn/temple/liga";
import { ArgsTable, Primary, Stories, Title } from "@storybook/addon-docs";
import { ComponentStory, Meta } from "@storybook/react";
import { ChangeAccountItem, IChangeAccountItem } from "../ChangeAccountItem";

export default {
  title: "Layout/HomeBroker/ChangeAccountItem",
  component: ChangeAccountItem,
  args: {
    loading: false,
    selected: false,
    // edit: "editar",
    account: "12345-6",
    accountLabel: "Conta",
    agency: "0001",
    agencyLabel: "Agência",
    bankName: "Banco Original",
    icon: <Star.Web height={12} width={12} fill="green" />,
    logo: "https://s3-alpha-sig.figma.com/img/c6bc/40d1/4f5addaafe9b9054f990d26b212f1a4d?Expires=1669593600&Signature=dmXAjYBZPaXngGTpalXFzRzoO9GRlprmTLEwyttPRDAHTC6-YJKrzHcHxzKQLCaQ117VfVHlQF6cyCcjl~~KJlucgDiDYuvEWObYyAcC85kWycQbppuRsqxuSFQqI4LjomD-YkVWTAab6WmyLsB0jA7hhrdqwMRusxJK3Oj3it3RQmolWmGIJevHwhLSuRrhi9VJql0w5MjRjuvpHtbsb4OBZyFnfN3vnyDwUCIVCbxetHWa6fQgA9uhYpTncLrbx8faCORx9GqRdYbsyAPTDecdC6QJ5opCwcRF01KxSAH2tzfucasScs1Hdba7ZU-y4oHQkWhtBUUg1x6L6mXoyQ__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA",
    logoFallback: "B",
    name: "Natasha Romanova",
    onClickEdit: () => alert("Edit click"),
  },
  argTypes: {
    dataComponent: { control: { type: null } },
    className: { control: { type: null } },
    icon: { control: { type: null } },
    onClickEdit: { control: { type: null } },
  },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title>ChangeAccountItem</Title>
          <Primary />
          <Stories />
          <ArgsTable />
        </>
      ),
    },
  },
} as Meta<IChangeAccountItem>;

const Template: ComponentStory<typeof ChangeAccountItem> = (args) => (
  <ChangeAccountItem {...args} />
);

export const Default = Template.bind({});
