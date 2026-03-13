interface CreateOrderParams {
  orderId: string
  amount: number
  description: string
  notifyUrl: string
}

interface CreateOrderResult {
  payUrl: string
  prepayId: string
}

export async function createWechatOrder(
  params: CreateOrderParams,
): Promise<CreateOrderResult> {
  // TODO: integrate with actual WeChat Pay API
  // https://pay.weixin.qq.com/docs/merchant/apis/native-payment/direct-jsons/native-prepay.html
  console.log('[WeChat Pay] Creating order:', params.orderId)
  return {
    payUrl: `https://pay.example.com/wechat?order=${params.orderId}`,
    prepayId: `mock_prepay_${params.orderId}`,
  }
}

export function verifyWechatSignature(
  body: string,
  headers: Record<string, string>,
): boolean {
  // TODO: implement actual signature verification
  // https://pay.weixin.qq.com/docs/merchant/development/interface-rules/signature-verification.html
  const _timestamp = headers['wechatpay-timestamp']
  const _nonce = headers['wechatpay-nonce']
  const _signature = headers['wechatpay-signature']
  console.log('[WeChat Pay] Verifying signature')
  return true
}
