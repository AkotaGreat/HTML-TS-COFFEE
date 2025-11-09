"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var viem_1 = require("viem");
var constants_js_js_1 = require("./constants-js.js");
var ConnectButton = document.getElementById('ConnectButton');
var buyCoffee = document.getElementById('buyCoffee');
var getBalanceButton = document.getElementById('getBalance');
var withdrawButton = document.getElementById('withdrawButton');
var checkAmountButton = document.getElementById('checkAmountButton');
var walletClient;
var publicClient;
function connect() {
    return __awaiter(this, void 0, void 0, function () {
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!(typeof window.ethereum !== 'undefined')) return [3 /*break*/, 2];
                    walletClient = (0, viem_1.createWalletClient)({
                        transport: (0, viem_1.custom)(window.ethereum)
                    });
                    return [4 /*yield*/, walletClient.requestAddresses()];
                case 1:
                    _a.sent();
                    ConnectButton.innerHTML = 'Connected';
                    return [3 /*break*/, 3];
                case 2:
                    console.log('Please download wallet');
                    _a.label = 3;
                case 3: return [2 /*return*/];
            }
        });
    });
}
function fund() {
    return __awaiter(this, void 0, void 0, function () {
        var ethAmountInput, ethAmount, connectedWallet, currentChain, tempPublicClient, request, hash;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    ethAmountInput = document.getElementById('ethAmount');
                    ethAmount = ethAmountInput.value;
                    console.log("Funding with ".concat(ethAmount));
                    if (!(typeof window.ethereum !== 'undefined')) return [3 /*break*/, 5];
                    walletClient = (0, viem_1.createWalletClient)({
                        transport: (0, viem_1.custom)(window.ethereum)
                    });
                    return [4 /*yield*/, walletClient.requestAddresses()];
                case 1:
                    connectedWallet = (_a.sent())[0];
                    return [4 /*yield*/, getCurrentChain(walletClient)];
                case 2:
                    currentChain = _a.sent();
                    tempPublicClient = (0, viem_1.createPublicClient)({
                        transport: (0, viem_1.custom)(window.ethereum)
                    });
                    return [4 /*yield*/, tempPublicClient.simulateContract({
                            address: constants_js_js_1.contractAddress,
                            abi: constants_js_js_1.abi,
                            functionName: 'fund',
                            account: connectedWallet,
                            chain: currentChain,
                            value: (0, viem_1.parseEther)(ethAmount)
                        })];
                case 3:
                    request = (_a.sent()).request;
                    return [4 /*yield*/, walletClient.writeContract(request)];
                case 4:
                    hash = _a.sent();
                    console.log("".concat(hash));
                    return [3 /*break*/, 6];
                case 5:
                    console.log('Please download wallet');
                    _a.label = 6;
                case 6: return [2 /*return*/];
            }
        });
    });
}
function getCurrentChain(client) {
    return __awaiter(this, void 0, void 0, function () {
        var chainId;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, client.getChainId()];
                case 1:
                    chainId = _a.sent();
                    if (chainId === 31337) {
                        return [2 /*return*/, {
                                id: 31337,
                                name: 'anvil',
                                nativeCurrency: {
                                    name: 'Ethereum',
                                    symbol: 'ETH',
                                    decimals: 18
                                },
                                rpcUrls: {
                                    default: {
                                        http: ['http://127.0.0.1:8545']
                                    }
                                }
                            }];
                    }
                    else {
                        throw new Error("Unsupported chain: ".concat(chainId));
                    }
                    return [2 /*return*/];
            }
        });
    });
}
function getBalance() {
    return __awaiter(this, void 0, void 0, function () {
        var tempPublicClient, balance;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!(typeof window.ethereum !== 'undefined')) return [3 /*break*/, 2];
                    tempPublicClient = (0, viem_1.createPublicClient)({
                        transport: (0, viem_1.custom)(window.ethereum)
                    });
                    return [4 /*yield*/, tempPublicClient.getBalance({
                            address: constants_js_js_1.contractAddress
                        })];
                case 1:
                    balance = _a.sent();
                    console.log((0, viem_1.formatEther)(balance));
                    _a.label = 2;
                case 2: return [2 /*return*/];
            }
        });
    });
}
function checkFundedAmount() {
    return __awaiter(this, void 0, void 0, function () {
        var addressInput, address, tempPublicClient, fundedAmount;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('Checking funded amount...');
                    if (!(typeof window.ethereum !== 'undefined')) return [3 /*break*/, 2];
                    addressInput = document.getElementById('wallet-Address');
                    address = addressInput.value;
                    if (!address || address.trim() === '') {
                        console.log('Enter a valid address');
                        return [2 /*return*/];
                    }
                    tempPublicClient = (0, viem_1.createPublicClient)({
                        transport: (0, viem_1.custom)(window.ethereum)
                    });
                    return [4 /*yield*/, tempPublicClient.readContract({
                            address: constants_js_js_1.contractAddress,
                            abi: constants_js_js_1.abi,
                            functionName: 'getAddressToAmountFunded',
                            args: [address]
                        })];
                case 1:
                    fundedAmount = _a.sent();
                    console.log("Address: ".concat(address));
                    console.log("FundedAmount: ".concat(fundedAmount));
                    return [3 /*break*/, 3];
                case 2:
                    console.log('Please download wallet');
                    _a.label = 3;
                case 3: return [2 /*return*/];
            }
        });
    });
}
function withdraw() {
    return __awaiter(this, void 0, void 0, function () {
        var connectedWallet, currentChain, tempPublicClient, request, hash, error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    console.log('Withdrawing funds...');
                    if (!(typeof window.ethereum !== 'undefined')) return [3 /*break*/, 8];
                    walletClient = (0, viem_1.createWalletClient)({
                        transport: (0, viem_1.custom)(window.ethereum)
                    });
                    return [4 /*yield*/, walletClient.requestAddresses()];
                case 1:
                    connectedWallet = (_a.sent())[0];
                    return [4 /*yield*/, getCurrentChain(walletClient)];
                case 2:
                    currentChain = _a.sent();
                    tempPublicClient = (0, viem_1.createPublicClient)({
                        transport: (0, viem_1.custom)(window.ethereum)
                    });
                    _a.label = 3;
                case 3:
                    _a.trys.push([3, 6, , 7]);
                    return [4 /*yield*/, tempPublicClient.simulateContract({
                            address: constants_js_js_1.contractAddress,
                            abi: constants_js_js_1.abi,
                            functionName: 'withdraw',
                            account: connectedWallet,
                            chain: currentChain
                        })];
                case 4:
                    request = (_a.sent()).request;
                    return [4 /*yield*/, walletClient.writeContract(__assign(__assign({}, request), { gas: BigInt(300000) }))];
                case 5:
                    hash = _a.sent();
                    console.log("Withdraw transaction hash: ".concat(hash));
                    return [3 /*break*/, 7];
                case 6:
                    error_1 = _a.sent();
                    console.error('Withdraw failed:', error_1.shortMessage || error_1);
                    return [3 /*break*/, 7];
                case 7: return [3 /*break*/, 9];
                case 8:
                    console.log('Please install MetaMask');
                    _a.label = 9;
                case 9: return [2 /*return*/];
            }
        });
    });
}
ConnectButton.onclick = connect;
buyCoffee.onclick = fund;
getBalanceButton.onclick = getBalance;
withdrawButton.onclick = withdraw;
checkAmountButton.onclick = checkFundedAmount;
