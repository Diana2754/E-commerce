import { Cart } from "../entities/Cart";
 
export interface CartRepository {
  save(cart: Cart): Promise<void>;
  findByUserId(userId: string): Promise<Cart | null>;
  delete(userId: string): Promise<void>;
}
 