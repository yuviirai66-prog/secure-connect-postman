require("dotenv").config();

const { MongoClient } = require("mongodb");
const uri = process.env.MONGO_URI || "";

console.log({
    uriLoaded: !!uri,
    correctPrefix: uri.startsWith("mongodb+srv://"),
    correctHost: uri.includes("@secure-connect-project.vcpyyfl.mongodb.net/"),
    hasAngleBrackets: /[<>]/.test(uri),
    hasSpaces: /\s/.test(uri),
    atSymbolCount: (uri.match(/@/g) || []).length
});

try {
    new MongoClient(uri);
    console.log("URI format: VALID");
} catch (error) {
    console.log("URI format: INVALID");
    console.log("Error:", error.message);
}