import { render, screen } from "@testing-library/react";
import ProductCard from "./ProductCard";

test("renders product title and price", () => {
  render(<ProductCard title="Test Product" price={99.99} image="test.jpg" />);
  expect(screen.getByText("Test Product")).toBeInTheDocument();
  expect(screen.getByText("$99.99")).toBeInTheDocument();
});
