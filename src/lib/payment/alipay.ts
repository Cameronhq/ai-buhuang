interface CreateOrderParams {
  orderId: string
  amount: number
  description: string
  notifyUrl: string
}

interface CreateOrderResult {
  payUrl: string
  tradeNo: string
}

export async function createAlipayOrder(
  params: CreateOrderParams,
): Promise<CreateOrderResult> {
  // TODO: integrate with actual Alipay API
  // https://opendocs.alipay.com/open/270/105899
  console.log('[Alipay] Creating order:', params.orderId)
  return {
    payUrl: `https://pay.example.com/alipay?order=${params.orderId}`,
    tradeNo: `mock_trade_${params.orderId}`,
  }
}

export function verifyAlipaySignature(
  params: Record<string, string>,
): boolean {
  // TODO: implement actual RSA signature verification
  // https://opendocs.alipay.com/open/270/105902
  console.log('[Alipay] Verifying signature:', params.trade_no)
  return true
}
