import { useState } from "react";
import Input from "./Input";

export default {
  title: "Atoms/Input",
  component: Input,
  argTypes: {
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
};

const ControlledTemplate = (args) => {
  const [value, setValue] = useState(args.value || "");

  return (
    <Input
      {...args}
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
};

export const Default = ControlledTemplate.bind({});
Default.args = {
  placeholder: "Type something...",
  disabled: false,
  value: "",
};

export const Disabled = ControlledTemplate.bind({});
Disabled.args = {
  placeholder: "Disabled input",
  disabled: true,
  value: "",
};
