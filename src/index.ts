import CartService from "./service/cartService.js";
import Cart from "./model/Cart.js";
import SAMPLE_ITEMS from "./utils/sampleItems.json" with { type: "json" };

function main() {
  const cartService = new CartService();
  const cart = new Cart();

  console.log("\n=== Iniciando simulação de carrinho ===");
  console.log("Adicionando itens ao carrinho...");
  cartService.addItemToCart(cart, SAMPLE_ITEMS[0]!);
  cartService.addItemToCart(cart, SAMPLE_ITEMS[0]!);
  cartService.addItemToCart(cart, SAMPLE_ITEMS[1]!);
  cartService.addItemToCart(cart, SAMPLE_ITEMS[2]!);
  cartService.addItemToCart(cart, SAMPLE_ITEMS[2]!);
  cartService.addItemToCart(cart, SAMPLE_ITEMS[5]!);
  cartService.addItemToCart(cart, SAMPLE_ITEMS[7]!);

  console.log("\nItens atuais no carrinho:");
  cartService.listCartItems(cart);

  console.log("\nRemovendo um item (id=1)...");
  cartService.removeItemFromCart(cart, 1);

  console.log("\nItens no carrinho após remoção:");
  cartService.listCartItems(cart);

  console.log("\nRemovendo outro item (id=2)...");
  cartService.removeItemFromCart(cart, 2);

  console.log("\nItens no carrinho após segunda remoção:");
  cartService.listCartItems(cart);

  console.log("\nExcluindo item do carrinho (id=3)...");
  cartService.deleteItemFromCart(cart, 3);

  console.log("\nItens no carrinho após exclusão:");
  cartService.listCartItems(cart);

  const totalValue = cartService.getTotalCartValue(cart);
  console.log(`\nValor total do carrinho: R$ ${totalValue}`);
  console.log("=== Simulação concluída ===\n");
}

main();
