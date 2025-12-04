import { describe, expect, test, beforeAll, afterAll } from '@jest/globals';
import { PostgreSqlContainer, StartedPostgreSqlContainer } from '@testcontainers/postgresql';
import { DataSource } from 'typeorm';
import { Order } from '../Order';
import { buildApp } from '../../../config/app';
import request from 'supertest';
import { Express } from 'express';

describe('US-1 : Créer une commande - E2E', () => {
    let container: StartedPostgreSqlContainer;
    let dataSource: DataSource;
    let app: Express;

    beforeAll(async () => {
        container = await new PostgreSqlContainer('postgres:16').withExposedPorts(5432).start();

        dataSource = new DataSource({
            type: 'postgres',
            host: container.getHost(),
            port: container.getPort(),
            username: container.getUsername(),
            password: container.getPassword(),
            database: container.getDatabase(),
            logging: false,
            entities: [Order],
            synchronize: true,
            entitySkipConstructor: true
        });

        await dataSource.initialize();

        const AppDataSource = require('../../../config/db.config').default;
        app = buildApp();
        Object.assign(AppDataSource, dataSource);

    });

    afterAll(async () => {
        if (dataSource?.isInitialized) await dataSource.destroy();
        if (container) await container.stop();
    });

    // -------------------------------------------------------------------

    test('Scénario 1 : création réussie', async () => {
        await dataSource.getRepository(Order).clear();

        const response = await request(app)
            .post('/api/order')
            .send({
                productIds: [40, 45],
                totalPrice: 300
            })
            .set('Content-Type', 'application/json');

        expect(response.status).toBe(201);

        const orders = await dataSource.getRepository(Order).find();
        expect(orders).toHaveLength(1);
        expect(orders[0].productIds).toEqual([40, 45]);
        expect(orders[0].totalPrice).toBe(300);
        expect(orders[0].status).toBe('PENDING');
    });

    // -------------------------------------------------------------------

    test('Scénario 2 : échec - totalPrice supérieur à 500', async () => {
        await dataSource.getRepository(Order).clear();

        const response = await request(app)
            .post('/api/order')
            .send({
                productIds: [1, 2],
                totalPrice: 1000
            })
            .set('Content-Type', 'application/json');

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Total price must be between 2 and 500.');

        const orders = await dataSource.getRepository(Order).find();
        expect(orders).toHaveLength(0);
    });

    // -------------------------------------------------------------------

    test('Scénario 3 : échec - totalPrice négatif', async () => {
        await dataSource.getRepository(Order).clear();

        const response = await request(app)
            .post('/api/order')
            .send({
                productIds: [50, 60],
                totalPrice: -10
            })
            .set('Content-Type', 'application/json');

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('Total price must be between 2 and 500.');

        const orders = await dataSource.getRepository(Order).find();
        expect(orders).toHaveLength(0);
    });

    // -------------------------------------------------------------------

    test('Scénario 4 : échec - trop de produits (> 5)', async () => {
        await dataSource.getRepository(Order).clear();

        const response = await request(app)
            .post('/api/order')
            .send({
                productIds: [1, 2, 3, 4, 5, 6],
                totalPrice: 200
            })
            .set('Content-Type', 'application/json');

        expect(response.status).toBe(400);
        expect(response.body.message).toBe('An order must contain between 1 and 5 products.');

        const orders = await dataSource.getRepository(Order).find();
        expect(orders).toHaveLength(0);
    });
});
