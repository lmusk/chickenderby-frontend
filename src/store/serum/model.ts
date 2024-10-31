export interface SerumMintRequest {
  serumId: number
  amount: number
  gasLimit?: number
  signature?: string
  deadline?: number
}
