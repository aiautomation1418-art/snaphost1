
export interface UploadResponse {
  success: boolean;
  image_url: string;
}

export interface HistoryItem {
  id: string;
  name: string;
  url: string;
  timestamp: number;
  size: string;
}
