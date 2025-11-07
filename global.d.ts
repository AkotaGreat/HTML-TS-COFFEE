// global.d.ts
import { EIP1193Provider } from "viem"

declare global {
  interface Window {
    ethereum?: any
  }
}
declare module "viem";
