import { Order } from './Order';
import { OrderRepository } from './orderRepository';

interface CreateOrderDTO {
    productIds: number[];
    totalPrice: number;
}

export class CreateOrderUseCase {
    constructor(private orderRepository: OrderRepository) {}

    async execute(data: CreateOrderDTO): Promise<Order> {
        const { productIds, totalPrice } = data;

        const order = new Order(productIds, totalPrice);

        try {
            const orderSaved = await this.orderRepository.save(order);
            return orderSaved;
        } catch (error) {
            throw new Error('Erreur lors de la création de la commande');
        }
    }
}
