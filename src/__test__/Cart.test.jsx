import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";
import Cart from "../Components/Main/Cart/index";


const mockStore = configureStore([]);

describe("Cart Component", () => {
  test("muestra carrito vacío", () => {
    const store = mockStore({ cart: [] });

    render(
      <Provider store={store}>
        <Cart />
      </Provider>
    );

    expect(screen.getByText(/carrito vacío/i)).toBeInTheDocument();
  });

  test("calcula total correctamente", () => {
   const store = mockStore({
  cart: [
    {
      id: 1,
      title: "Producto 1",
      price: 10,
      quantity: 2,
      image: "https://via.placeholder.com/100"
    }
  ],
});

    render(
      <Provider store={store}>
        <Cart />
      </Provider>
    );

    expect(screen.getByText(/total de productos: 2/i)).toBeInTheDocument();
    expect(screen.getByText(/total a pagar: \$20\.00/i)).toBeInTheDocument();
  });
});
