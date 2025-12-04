import { describe, expect, test } from '@jest/globals';
import { CreateOrderUseCase } from '../createOrderUseCase';
import { Order } from '../Order';
import { OrderRepository } from '../orderRepository';

class CreateOrderDummyRepository implements OrderRepository {
    async save(order: Order): Promise<Order> {
        return order;
    }
}

class CreateOrderMockFailRepository implements OrderRepository {
    async save(order: Order): Promise<Order> {
        throw new Error('database error');
    }
}

describe('US-1 : Créer un ordre', () => {
    
    test('Scénario 1 : création réussie', async () => {
        const repo = new CreateOrderDummyRepository();
        const useCase = new CreateOrderUseCase(repo);

        await expect(
            useCase.execute({
                productIds: [40, 45],
                totalPrice: 300
            })
        ).resolves.not.toThrow();
    });

    test('Scénario 2 : échec, prix supérieur à 500', async () => {
        const repo = new CreateOrderDummyRepository();
        const useCase = new CreateOrderUseCase(repo);

        await expect(
            useCase.execute({
                productIds: [40, 45],
                totalPrice: 10000
            })
        ).rejects.toThrow('Total price must be between 2 and 500.');
    });

    test('Scénario 3 : échec, prix négatif', async () => {
        const repo = new CreateOrderDummyRepository();
        const useCase = new CreateOrderUseCase(repo);

        await expect(
            useCase.execute({
                productIds: [40, 45],
                totalPrice: -10
            })
        ).rejects.toThrow('Total price must be between 2 and 500.');
    });

    test('Scénario 4 : échec de sauvegarde non prévue', async () => {
        const repo = new CreateOrderMockFailRepository();
        const useCase = new CreateOrderUseCase(repo);

        await expect(
            useCase.execute({
                productIds: [10, 20],
                totalPrice: 200
            })
        ).rejects.toThrow('Erreur lors de la création de la commande');
    });

});
