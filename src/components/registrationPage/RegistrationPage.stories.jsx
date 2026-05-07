import RegistrationPage from "./RegistrationPage";

export default {
  title: "Pages/RegistrationPage",
  component: RegistrationPage,
};

const Template = (args) => <RegistrationPage {...args} />;

export const Default = Template.bind({});
Default.args = {};

export const Prefilled = Template.bind({});
Prefilled.args = {
  initialValues: {
    name: "Jane Doe",
    email: "jane@example.com",
    password: "password123",
  },
};

export const ErrorState = Template.bind({});
ErrorState.args = {
  initialValues: {
    name: "",
    email: "",
    password: "",
  },
  showErrors: true, // your component can use this flag to render validation messages
};

export const SuccessState = Template.bind({});
SuccessState.args = {
  initialValues: {
    name: "John Smith",
    email: "john@example.com",
    password: "securePass!",
  },
  submitted: true, // your component can use this flag to show a success message
};
