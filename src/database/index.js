import mongoose, { Schema } from "mongoose";
import { db } from "../../config.js";
import Logger from "../core/Logger.js";
export const dbURI = `mongodb+srv://prasadsubhedar5460_db_user:${encodeURIComponent(
  db.password
)}@todo.25pnc8s.mongodb.net/todo`;
import { environment } from "../../config.js";

const options = {
  autoIndex: true,
  maxPoolSize: 10,
  minPoolSize: 0,
  connectTimeoutMS: 10000,
  socketTimeoutMS: 45000,   
  family: 4,                    
  serverSelectionTimeoutMS: 5000, 
};
function setRunValidators() {
  return {
    runValidators: true,
  };
}
mongoose.set("strictQuery", true);
if (environment !== "test") {
  mongoose
    .plugin((schema) => {
      schema.pre("update", setRunValidators);
      schema.pre("updateOne", setRunValidators);
      schema.pre("updateMany", setRunValidators);
    schema.pre("findOneAndUpdate", setRunValidators);
  })
  .connect(dbURI, options)
  .then(() => {
    Logger.info("Mongoose Connection Success");
  })
  .catch((err) => Logger.error("Mongoose Connection Error " + err));
}

// connection events
mongoose.connection.on("connected", () => {
  Logger.info("Mongoose default connection open to " + dbURI);
});
mongoose.connection.on("error", () => {
  Logger.error("Mongoose default connection error " + dbURI);
});
mongoose.connection.on("disconnected", () => {
  Logger.info("Mongoose default connection disconnected");
});
process.on("SIGINT", () => {
  mongoose.connection.close().finally(() => {
    Logger.info(
      "Mongoose default connection disconnected through app termination"
    );
    process.exit(0);
  });
});
export const connection = mongoose.connection;