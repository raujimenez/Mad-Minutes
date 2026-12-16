require('dotenv').config();

const { MongoClient } = require('mongodb');

let client = null;
let connecting = null;

/**
 * Lazily creates one shared MongoClient for the whole process and returns
 * the Mad-Minutes database. A failed connection attempt is not cached, so
 * the next request will retry.
 */
const getDb = async () => {
    if (!process.env.DBCONNECTION)
        throw new Error('DBCONNECTION is not set');

    if (!client) {
        if (!connecting) {
            const candidate = new MongoClient(process.env.DBCONNECTION, { serverSelectionTimeoutMS: 5000 });
            connecting = candidate.connect()
                .then(() => { client = candidate; return client; })
                .finally(() => { connecting = null; });
        }
        await connecting;
    }
    return client.db('Mad-Minutes');
};

const getProblemCollection = async () => (await getDb()).collection('problem-sets');

const closeDb = async () => {
    if (client) {
        const old = client;
        client = null;
        await old.close();
    }
};

module.exports = { getDb, getProblemCollection, closeDb };
