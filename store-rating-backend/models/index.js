const User = require("./User");
const Store = require("./Store");
const Rating = require("./Rating");

// Store belongs to a User (store owner)
Store.belongsTo(User, { as: "owner", foreignKey: "ownerId" });
User.hasMany(Store, { as: "stores", foreignKey: "ownerId" });

// Rating belongs to User
Rating.belongsTo(User, { foreignKey: "userId" });
User.hasMany(Rating, { foreignKey: "userId" });

// Rating belongs to Store
Rating.belongsTo(Store, { foreignKey: "storeId" });
Store.hasMany(Rating, { foreignKey: "storeId" });

module.exports = { User, Store, Rating };
