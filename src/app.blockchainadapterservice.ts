import {Injectable, Module} from '@nestjs/common';
import {Contract, ethers, JsonRpcProvider, SigningKey, TransactionReceipt, Wallet} from "ethers";
import {ConfigModule, ConfigService} from "@nestjs/config";
@Module({
  imports: [ConfigModule]
})

@Injectable()
export class BlockchainAdapterService {
  URL : string
  contractAddress : string
  provider : JsonRpcProvider
  contract : Contract
  private_key : String
  wallet : Wallet

  constructor(private configService : ConfigService) {
    this.URL = this.configService.get<string>('URL', "TEST!")
    this.contractAddress  = this.configService.get<string>('CONTRACT', "TEST!")
    this.provider = new ethers.JsonRpcProvider(this.URL);
    this.contract = new ethers.Contract(this.contractAddress, this.erc20Abi, this.provider)
    this.private_key = this.configService.get<string>('PRIVATE_KEY', "TEST!")
    let signkey = this.private_key
    this.wallet = new ethers.Wallet(signkey as string, this.provider)
  }


  erc20Abi = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address account) view returns (uint256)"
  ];


  async getName(): Promise<string> {
    const name = await this.contract.name()
    return name;
  }
  async getSupply(): Promise<string> {
    let supply = await this.contract.totalSupply()
    supply = supply.toString()
    return supply;
  }
  async getSymbol(): Promise<string> {
    let symbol = await this.contract.symbol()
    return symbol;
  }
  async getBalance(wallet): Promise<string> {
    let balance = await this.contract.balanceOf(wallet)
    balance = balance.toString()
    return balance;
  }

  async transferEth(address, amount) : Promise<TransactionReceipt | null> {
    let txHash = await this.wallet.sendTransaction({
      to: address,
      value: ethers.parseEther(amount.toString())
    })
    console.log(txHash.hash)
    let receipt = await txHash.wait()
    return receipt
  }

}

