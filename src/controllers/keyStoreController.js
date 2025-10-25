async function create(client, primaryKey, secondaryKey) {
    try {
        const keys = await KeyStoreModel.create({ client, primaryKey, secondaryKey })
        return keys
    } catch (error) {
        throw error
    }
}
export { create }