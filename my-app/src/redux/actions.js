export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const INCREMENT_QUANTITY = "INCREMENT_QUANTITY";
export const DECREMENT_QUANTITY = "DECREMENT_QUANTITY";

export const addToCart = (product, variation, selectedColor) => ({
  type: ADD_TO_CART,
  payload: {
    ...product,
    variation,
    selectedColor,
    cartKey: `${product.id}-${variation}-${selectedColor}`,
  },
});

export const removeFromCart = (cartKey) => ({
  type: REMOVE_FROM_CART,
  payload: cartKey,
});

export const incrementQuantity = (cartKey) => ({
  type: INCREMENT_QUANTITY,
  payload: cartKey,
});

export const decrementQuantity = (cartKey) => ({
  type: DECREMENT_QUANTITY,
  payload: cartKey,
});
