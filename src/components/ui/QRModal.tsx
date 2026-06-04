"use client";
import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import Button from "./Button";

interface QRModalProps {
  open: boolean;
  onClose: () => void;
  value: string;   // the data to encode
  title?: string;
  subtitle?: string;
}

export default function QRModal({ open, onClose, value, title = "Scan to Mark Attendance", subtitle }: QRModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [generated, setGenerated] = useState(false);

  useEffect(() => {
    if (!open || !value) return;
    import("qrcode").then(QRCode => {
      if (canvasRef.current) {
        QRCode.toCanvas(canvasRef.current, value, {
          width: 240,
          margin: 2,
          color: { dark: "#0A1628", light: "#FFFFFF" },
        }, (err: any) => {
          if (!err) setGenerated(true);
        });
      }
    });
  }, [open, value]);

  return (
    <Modal open={open} onClose={onClose} title={title} maxWidth="sm">
      <div className="p-6 flex flex-col items-center gap-4">
        {subtitle && (
          <p className="text-sm text-[var(--color-text-muted)] text-center">{subtitle}</p>
        )}
        <div className="p-4 bg-white rounded-2xl shadow-md">
          <canvas ref={canvasRef} className="block" />
          {!generated && (
            <div className="w-[240px] h-[240px] flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-navy-900 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>
        <div className="text-center">
          <p className="text-xs text-[var(--color-text-muted)] font-mono break-all">{value}</p>
        </div>
        <div className="flex gap-3 w-full">
          <Button variant="outline" fullWidth onClick={onClose}>Close</Button>
          <Button variant="primary" fullWidth onClick={() => {
            if (canvasRef.current) {
              const link = document.createElement("a");
              link.download = "cac-attendance-qr.png";
              link.href = canvasRef.current.toDataURL();
              link.click();
            }
          }}>
            Download QR
          </Button>
        </div>
      </div>
    </Modal>
  );
}
