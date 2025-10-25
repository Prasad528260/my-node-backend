import mongoose from "mongoose";


const keyStoreSchema = new mongoose.Schema({
    client: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        
    },
    primaryKey: {
        type: String,
        required: true,
        trim: true
    },
    secondaryKey: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true,
    versionKey: false
})
keyStoreSchema.index({ client: 1 })
keyStoreSchema.index({ client: 1, primaryKey: 1,status: 1 })
keyStoreSchema.index({ client: 1, secondaryKey: 1,status: 1 })
const KeyStoreModel = mongoose.model("KeyStore", keyStoreSchema)

export default KeyStoreModel
