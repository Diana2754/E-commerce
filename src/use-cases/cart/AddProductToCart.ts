export class AddProductToCart {
  execute(cart, product, quantity) {
    cart.addItem(product, quantity);
  }
}