export async function exportPresentationToPdf() {
  window.print();
}

export async function exportPresentationToPptx() {
  // Placeholder: integrate PptxGenJS and deduct export credits server-side.
  return { status: "not_implemented" };
}
