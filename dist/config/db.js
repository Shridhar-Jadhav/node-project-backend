"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const mysql2_1 = __importDefault(require("mysql2"));
exports.db = mysql2_1.default.createConnection({
    host: "localhost",
    user: "innovationdb",
    password: "dfnsdjkn35465W#dfa5",
    database: "innovationdb",
});
exports.db.connect((err) => {
    if (err)
        console.log("MySQL Connection Error:", err);
    else
        console.log("MySQL Connected Successfully!");
});
