declare module "qrcode" {
  export interface QRCodeRenderersOptions {
    width?: number;
    margin?: number;
    color?: {
      dark?: string;
      light?: string;
    };
  }

  export function toCanvas(
    canvas: HTMLCanvasElement,
    text: string,
    options?: QRCodeRenderersOptions,
    callback?: (error: Error | null | undefined) => void
  ): void;
}
