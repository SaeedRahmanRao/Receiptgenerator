import jsPDF from "jspdf"
import { getCurrencySymbol } from "./currency"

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

export function createPDF(data: ReceiptData) {
  const doc = new jsPDF()
  
  // Get currency symbol and handle long currency codes
  let currencySymbol = getCurrencySymbol(data.currency)
  // For very long currency symbols, use a shorter version
  if (currencySymbol.length > 3) {
    currencySymbol = data.currency
  }
  
  const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  // Set black color for all text
  doc.setTextColor(0, 0, 0)
  doc.setDrawColor(0, 0, 0)

  // Header - centered like in preview
  doc.setFontSize(24)
  doc.setFont("helvetica", "bold")
  doc.text("RECEIPT", 105, 25, { align: "center" })
  
  doc.setFontSize(16)
  doc.setFont("helvetica", "normal")
  doc.text(`${data.month} ${new Date(data.date).getFullYear()}`, 105, 40, { align: "center" })

  // Service/Company name - centered like in preview
  doc.setFontSize(14)
  doc.setFont("helvetica", "bold")
  doc.text(data.service, 105, 55, { align: "center" })

  // Receipt Details Table - matching preview structure
  let yPosition = 75
  const lineHeight = 20
  const col1X = 20
  const col2X = 100
  
  // Draw table border with rounded corners effect
  doc.rect(col1X - 5, yPosition - 10, 170, 70)

  const details = [
    ["Recipient Name:", data.recipientName],
    ["Date:", formattedDate],
    ["Payment Method:", data.paymentMethod],
  ]

  details.forEach(([label, value], index) => {
    const currentY = yPosition + (index * lineHeight)
    
    // Background for label column (gray-100 equivalent)
    doc.setFillColor(243, 244, 246)
    doc.rect(col1X - 5, currentY - 5, 70, lineHeight, "F")
    
    // Label - bold and left-aligned
    doc.setFont("helvetica", "bold")
    doc.text(label, col1X, currentY + 5)
    
    // Value - normal weight, left-aligned
    doc.setFont("helvetica", "normal")
    doc.text(value, col2X, currentY + 5)
    
    // Bottom border for each row
    if (index < details.length - 1) {
      doc.line(col1X - 5, currentY + lineHeight - 5, col1X + 165, currentY + lineHeight - 5)
    }
  })

  // Services Table - matching preview structure exactly
  yPosition = 160
  const tableWidth = 170
  const tableX = 20
  
  // Table header with gray background
  doc.setFillColor(243, 244, 246)
  doc.rect(tableX, yPosition - 5, tableWidth, 25, "F")
  
  // Draw table borders
  doc.rect(tableX, yPosition - 5, tableWidth, 50)
  
  // Column dividers
  doc.line(tableX + 60, yPosition - 5, tableX + 60, yPosition + 45) // Description column
  doc.line(tableX + 110, yPosition - 5, tableX + 110, yPosition + 45) // Rate column
  doc.line(tableX + 140, yPosition - 5, tableX + 140, yPosition + 45) // Hours column
  
  // Header text - matching preview alignment
  doc.setFont("helvetica", "bold")
  doc.text("Description", tableX + 5, yPosition + 8)
  doc.text("Rate", tableX + 65, yPosition + 8)
  doc.text("Hours", tableX + 115, yPosition + 8)
  doc.text("Amount", tableX + 145, yPosition + 8)
  
  // Table data row
  yPosition += 30
  doc.setFont("helvetica", "normal")
  doc.text(data.service, tableX + 5, yPosition + 8)
  doc.text(`${currencySymbol}${data.hourlyRate.toFixed(2)}`, tableX + 65, yPosition + 8)
  doc.text(data.totalHours.toString(), tableX + 115, yPosition + 8)
  doc.text(`${currencySymbol}${data.totalAmount.toFixed(2)}`, tableX + 145, yPosition + 8)
  
  // Bottom border for data row
  doc.line(tableX, yPosition + 15, tableX + tableWidth, yPosition + 15)

  // Total Section - positioned to the right like in preview
  yPosition = 230
  const totalWidth = 100
  const totalX = 95
  
  // Draw total box border
  doc.rect(totalX, yPosition - 5, totalWidth, 60)
  
  // Subtotal row
  doc.setFillColor(243, 244, 246)
  doc.rect(totalX, yPosition - 5, 50, 20, "F")
  doc.setFont("helvetica", "bold")
  doc.text("Subtotal:", totalX + 5, yPosition + 12)
  doc.setFont("helvetica", "normal")
  doc.text(`${currencySymbol}${data.totalAmount.toFixed(2)}`, totalX + 95, yPosition + 12, { align: "right" })
  
  // Bottom border for subtotal
  doc.line(totalX, yPosition + 15, totalX + totalWidth, yPosition + 15)
  
  // USD equivalent if different currency
  if (data.currency !== "USD") {
    yPosition += 20
    doc.setFillColor(243, 244, 246)
    doc.rect(totalX, yPosition - 5, 50, 20, "F")
    doc.setFont("helvetica", "bold")
    doc.text("USD Equivalent:", totalX + 5, yPosition + 12)
    doc.setFont("helvetica", "normal")
    doc.text(`$${data.usdAmount.toFixed(2)}`, totalX + 95, yPosition + 12, { align: "right" })
    
    // Bottom border for USD equivalent
    doc.line(totalX, yPosition + 15, totalX + totalWidth, yPosition + 15)
  }
  
  // Total row with gray background
  yPosition += 20
  doc.setFillColor(243, 244, 246)
  doc.rect(totalX, yPosition - 5, 50, 20, "F")
  doc.setFont("helvetica", "bold")
  doc.setFontSize(14)
  doc.text("Total:", totalX + 5, yPosition + 12)
  doc.text(`${currencySymbol}${data.totalAmount.toFixed(2)}`, totalX + 95, yPosition + 12, { align: "right" })

  // Footer - centered like in preview
  yPosition = 310
  doc.setFontSize(12)
  doc.setFont("helvetica", "normal")
  doc.text("Thank you for your business!", 105, yPosition, { align: "center" })
  yPosition += 10
  doc.setFont("helvetica", "bold")
  doc.text(data.recipientName, 105, yPosition, { align: "center" })
  
  // Add top border line above footer (matching preview border-t-2)
  doc.line(20, yPosition - 15, 190, yPosition - 15)

  // Generate filename in monthYearReceipt.pdf format
  const month = data.month.toLowerCase()
  const year = new Date(data.date).getFullYear()
  const fileName = `${month}${year}Receipt.pdf`
  
  // Save the PDF
  doc.save(fileName)
}
