import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_QUANTITY,
  DECREMENT_QUANTITY,
} from "./actions";

const initialState = {
  items: [],
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      const idx = state.items.findIndex(
        (item) => item.cartKey === action.payload.cartKey,
      );

      if (idx !== -1) {
        const nextItems = [...state.items];
        nextItems[idx] = {
          ...nextItems[idx],
          quantity: nextItems[idx].quantity + 1,
        };
        return { ...state, items: nextItems };
      }

      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }],
      };
    }

    case INCREMENT_QUANTITY:
      return {
        ...state,
        items: state.items.map((item) =>
          item.cartKey === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      };

    case DECREMENT_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.cartKey === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item,
          )
          .filter((item) => item.quantity > 0),
      };

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((item) => item.cartKey !== action.payload),
      };

    default:
      return state;
  }
};
