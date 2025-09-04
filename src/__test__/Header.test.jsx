import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Header from "../Components/Header";


test("Header renderiza correctamente", () => {
  render(
    <BrowserRouter>
      <Header />
    </BrowserRouter>
  );

  expect(screen.getByAltText("Logo")).toBeInTheDocument();
  expect(screen.getByText(/inicio/i)).toBeInTheDocument();
  expect(screen.getByText(/carrito/i)).toBeInTheDocument();
});
