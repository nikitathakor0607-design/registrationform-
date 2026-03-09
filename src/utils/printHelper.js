export const handlePrintReceipt = (elementId) => {
  const printContents = document.getElementById(elementId).innerHTML;
  const originalContents = document.body.innerHTML;

  // Create a temporary print-friendly window
  window.print();
};