import QRCode from "qrcode";

export const generateQRCode = async (value, mode = "H") => {
  // L, M, Q, H
  try {
    let qr = await QRCode.toDataURL(`${value}`, { errorCorrectionLevel: mode });
    return qr;
  } catch (error) {
    console.error(error);
    return;
  }
};
