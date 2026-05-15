import type Cart from "../model/Cart";
import type { Item } from "../model/Cart";

export default class CartService {
  constructor() {}

  addItemToCart(cart: Cart, item: Item) {
    cart.addItem(item);
  }
  removeItemFromCart(cart: Cart, itemId: number) {
    cart.removeItem(itemId);
  }

  deleteItemFromCart(cart: Cart, itemId: number) {
    cart.deleteItem(itemId);
  }

  getTotalCartValue(cart: Cart) {
    return cart.getTotalCartValue();
  }

  listCartItems(cart: Cart) {
    cart.listCartItems();
  }
}
