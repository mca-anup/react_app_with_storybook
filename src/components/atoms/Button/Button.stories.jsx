import Button from "./Button";

export default {
  title: "Atoms/Button",
  component: Button,
  argTypes: {
    label: { control: "text" },
    disabled: { control: "boolean" },
    variant: {
      control: { type: "select" },
      options: ["default", "primary", "secondary", "warning", "danger"],
    },
    onClick: { action: "clicked" },
  },
};

const Template = (args) => <Button {...args} />;

export const Default = Template.bind({});
Default.args = {
  label: "Default",
  variant: "default",
};

export const Primary = Template.bind({});
Primary.args = {
  label: "Primary",
  variant: "primary",
};

export const Secondary = Template.bind({});
Secondary.args = {
  label: "Secondary",
  variant: "secondary",
};

export const Warning = Template.bind({});
Warning.args = {
  label: "Warning",
  variant: "warning",
};

export const Danger = Template.bind({});
Danger.args = {
  label: "Danger",
  variant: "danger",
};
