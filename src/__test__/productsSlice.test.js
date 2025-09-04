import axios from "axios";
import { fetchProducts } from "../Components/state/products.slice";
import configureStore from "redux-mock-store";
import { thunk } from "redux-thunk";

jest.mock("axios");

const middlewares = [thunk];
const mockStore = configureStore(middlewares);

describe("fetchProducts async thunk", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("debe cargar productos correctamente", async () => {
    const products = [{ id: 1, title: "Producto 1" }];

    // axios ya está mockeado
    axios.get.mockResolvedValue({ data: products });

    const store = mockStore({
      products: { items: [], loading: false, error: null },
    });

    await store.dispatch(fetchProducts());

    const actions = store.getActions();

    expect(actions[0].type).toBe("products/fetchProducts/pending");
    expect(actions[1].type).toBe("products/fetchProducts/fulfilled");
    expect(actions[1].payload).toEqual(products); 
  });

  it("debe manejar error si falla la API", async () => {
    const errorMessage = "Error API";

    axios.get.mockRejectedValue(new Error(errorMessage));

    const store = mockStore({
      products: { items: [], loading: false, error: null },
    });

    await store.dispatch(fetchProducts());

    const actions = store.getActions();

    expect(actions[0].type).toBe("products/fetchProducts/pending");
    expect(actions[1].type).toBe("products/fetchProducts/rejected");
    expect(actions[1].error.message).toBe("Rejected");
  });
});