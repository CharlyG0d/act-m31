import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import store from "../Components/app/store";
import App from "../Components/app/App";

describe("App Component", () => {
  test("renderiza Header y AppRouter", () => {
    render(
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    );

    expect(screen.getByAltText("Logo")).toBeInTheDocument();
    expect(screen.getByText(/inicio/i)).toBeInTheDocument();
    expect(screen.getByText(/carrito/i)).toBeInTheDocument();
  });
});