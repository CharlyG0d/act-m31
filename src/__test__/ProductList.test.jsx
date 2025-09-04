import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import configureStore from "redux-mock-store";
import { thunk } from "redux-thunk";
import ProductList from "../Components/Main/ProductList/index";


const mockStore = configureStore([thunk]);

describe("ProductList Component", () => {
  test("muestra mensaje de carga", () => {
    const store = mockStore({ products: { items: [], loading: true, error: null } });

    render(
      <Provider store={store}>
        <ProductList />
      </Provider>
    );

    expect(screen.getByText(/cargando productos/i)).toBeInTheDocument();
  });

  test("muestra error si hay problema", () => {
    const store = mockStore({ products: { items: [], loading: false, error: "Error" } });

    render(
      <Provider store={store}>
        <ProductList />
      </Provider>
    );

    expect(screen.getByText(/error: error/i)).toBeInTheDocument();
  });
});
