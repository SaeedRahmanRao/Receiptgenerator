import { getCurrencySymbol } from "@/utils/currency"

interface ReceiptData {
  recipientName: string
  service: string
  date: string
  month: string
  currency: string
  hourlyRate: number
  totalHours: number
  totalAmount: number
  usdAmount: number
  paymentMethod: string
}

interface ReceiptPreviewProps {
  data: ReceiptData
}

export function ReceiptPreview({ data }: ReceiptPreviewProps) {
  const currencySymbol = getCurrencySymbol(data.currency)
  const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="rounded-lg border border-gray-300 bg-white p-8 shadow-lg">
      <div className="space-y-6">
        {/* Header */}
        <div className="border-b-2 border-black pb-4">
          <h1 className="text-3xl font-bold text-black text-center">
            RECEIPT
          </h1>
          <p className="text-lg text-black text-center mt-2">
            {data.month} {new Date(data.date).getFullYear()}
          </p>
        </div>

        {/* Company/Service Info */}
        <div className="text-center">
          <h2 className="text-xl font-semibold text-black">{data.service}</h2>
        </div>

        {/* Receipt Details Table */}
        <div className="overflow-hidden border border-gray-400 rounded-lg">
          <table className="w-full">
            <tbody>
              <tr className="border-b border-gray-400">
                <td className="px-4 py-3 font-semibold text-black bg-gray-100 w-1/3">Recipient Name:</td>
                <td className="px-4 py-3 text-black">{data.recipientName}</td>
              </tr>
              <tr className="border-b border-gray-400">
                <td className="px-4 py-3 font-semibold text-black bg-gray-100">Date:</td>
                <td className="px-4 py-3 text-black">{formattedDate}</td>
              </tr>
              <tr className="border-b border-gray-400">
                <td className="px-4 py-3 font-semibold text-black bg-gray-100">Payment Method:</td>
                <td className="px-4 py-3 text-black">{data.paymentMethod}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Services Table */}
        <div className="overflow-hidden border border-gray-400 rounded-lg">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-400">
                <th className="px-4 py-3 text-left font-semibold text-black">Description</th>
                <th className="px-4 py-3 text-center font-semibold text-black">Rate</th>
                <th className="px-4 py-3 text-center font-semibold text-black">Hours</th>
                <th className="px-4 py-3 text-right font-semibold text-black">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-400">
                <td className="px-4 py-3 text-black">{data.service}</td>
                <td className="px-4 py-3 text-center text-black">
                  {currencySymbol}{data.hourlyRate.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-center text-black">{data.totalHours}</td>
                <td className="px-4 py-3 text-right text-black">
                  {currencySymbol}{data.totalAmount.toFixed(2)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Total Section */}
        <div className="flex justify-end">
          <div className="w-64 border border-gray-400 rounded-lg overflow-hidden">
            <table className="w-full">
              <tbody>
                <tr className="border-b border-gray-400">
                  <td className="px-4 py-3 font-semibold text-black bg-gray-100">Subtotal:</td>
                  <td className="px-4 py-3 text-right text-black">
                    {currencySymbol}{data.totalAmount.toFixed(2)}
                  </td>
                </tr>
                {data.currency !== "USD" && (
                  <tr className="border-b border-gray-400">
                    <td className="px-4 py-3 font-semibold text-black bg-gray-100">USD Equivalent:</td>
                    <td className="px-4 py-3 text-right text-black">
                      ${data.usdAmount.toFixed(2)}
                    </td>
                  </tr>
                )}
                <tr className="bg-gray-100">
                  <td className="px-4 py-3 font-bold text-black text-lg">Total:</td>
                  <td className="px-4 py-3 text-right font-bold text-black text-lg">
                    {currencySymbol}{data.totalAmount.toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t-2 border-black pt-6 text-center">
          <p className="text-black mb-2">Thank you for your business!</p>
          <p className="font-semibold text-black">{data.recipientName}</p>
        </div>
      </div>
    </div>
  )
}
