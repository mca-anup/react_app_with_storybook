import DashboardLayout from "./DashboardLayout";
import Card from "../../molecules/Card/Card";

export default {
  title: "Templates/DashboardLayout",
  component: DashboardLayout,
};

const Template = (args) => (
  <DashboardLayout {...args}>
    <Card
      title="Welcome"
      description="This is the dashboard layout with a sidebar and header."
      image="https://via.placeholder.com/250x150"
    />
  </DashboardLayout>
);

export const Default = Template.bind({});
Default.args = {};
