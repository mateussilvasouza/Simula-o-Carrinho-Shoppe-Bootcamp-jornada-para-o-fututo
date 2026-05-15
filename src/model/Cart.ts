export type Item = {
  id: number;
  name: string;
  price: number;
};

export type ItemCart = Item & {
  quantity: number;
};

export default class Cart {
  private _cart: ItemCart[];
  constructor() {
    this._cart = [];
  }

  addItem(newItem: Item) {
    const hasItem = this._cart.findIndex((item) => item.id === newItem.id);

    if (hasItem !== -1) {
      const item = this._cart[hasItem];
      if (item) {
        item.quantity += 1;
      }
    } else
      this._cart.push({
        quantity: 1,
        ...newItem,
      });
  }

  removeItem(removeItemId: number) {
    const itemExist = this._cart.findIndex((item) => item.id === removeItemId);
    if (itemExist !== -1) {
      const item = this._cart[itemExist];
      if (item && item.quantity > 1) item.quantity--;
      if (item && item.quantity === 0) this._cart.splice(itemExist, 1);
    } else {
      throw new Error("Item not exist in Cart.");
    }
  }

  deleteItem(removeItemId: number) {
    const itemExist = this._cart.findIndex((item) => item.id === removeItemId);

    if (itemExist !== -1) {
      this._cart.splice(itemExist, 1);
    } else {
      throw new Error("Item not exist in Cart.");
    }
  }

  calcTotalItemValue(value: Item) {
    const item = this._cart.find((item) => item.id === value.id);
    if (item) {
      return item.price * item.quantity;
    } else {
      return 0;
    }
  }

  listCartItems() {
    return this._cart.forEach((item) => {
      console.log(
        `${item.id} - ${item.name} - ${item.quantity} : R$${this.calcTotalItemValue(item)}`,
      );
    });
  }

  getTotalCartValue() {
    return `R$${Number(
      this._cart.reduce((acc, item) => this.calcTotalItemValue(item) + acc, 0),
    ).toFixed(2)}`;
  }
}
