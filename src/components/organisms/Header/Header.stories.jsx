import Header from "./Header";

export default {
  title: "Organisms/Header",
  component: Header,
  argTypes: {
    logo: { control: "text" },
    title: { control: "text" },
    links: { control: "object" },
    onLogin: { action: "login clicked" },
  },
};

const Template = (args) => <Header {...args} />;

export const Default = Template.bind({});
Default.args = {
  logo: "https://via.placeholder.com/80x40",
  title: "My App",
  links: [
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

export const WithoutLogo = Template.bind({});
WithoutLogo.args = {
  title: "App Without Logo",
  links: [
    { label: "Dashboard", href: "#" },
    { label: "Settings", href: "#" },
  ],
};

export const Minimal = Template.bind({});
Minimal.args = {
  title: "Minimal Header",
  links: [],
};
