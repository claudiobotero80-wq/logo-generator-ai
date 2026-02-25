export interface LogoRequest {
  prompt: string;
  style?: string;
  color?: string;
}

export interface LogoResult {
  id: string;
  url: string;
  prompt: string;
  createdAt: string;
}