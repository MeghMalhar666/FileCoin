"use client";

type QRBadgeProps = {
  text: string; // content to encode
  size?: number;
};

export default function QRBadge({ text, size = 128 }: QRBadgeProps) {
  const encoded = encodeURIComponent(text);
  const src = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}`;
  return (
    <img
      src={src}
      alt="QR Code"
      width={size}
      height={size}
      className="rounded border"
      style={{ borderColor: '#2a4c65' }}
    />
  );
}


