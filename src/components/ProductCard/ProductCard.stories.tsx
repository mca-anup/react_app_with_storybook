import type { Meta, StoryObj } from "@storybook/react";
import ProductCard from "./ProductCard";

const meta: Meta<typeof ProductCard> = {
  title: "Molecules/ProductCard",
  component: ProductCard,
  argTypes: {
    title: { control: "text" },
    price: { control: "number" },
    image: { control: "text" },
  },
};
export default meta;

type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {
  args: {
    title: "Sample Product",
    price: 29.99,
    image: "https://via.placeholder.com/200",
  },
};
