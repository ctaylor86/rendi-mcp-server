// Rendi API Types

export interface RendiConfig {
  apiKey: string;
}

// Request types
export interface RunFFmpegCommandRequest {
  ffmpeg_command: string;
  input_files: Record<string, string>;
  output_files: Record<string, string>;
  max_command_run_seconds?: number;
  vcpu_count?: number;
}

export interface RunChainedFFmpegCommandsRequest {
  ffmpeg_commands: string[];
  input_files: Record<string, string>;
  output_files: Record<string, string>;
  max_command_run_seconds?: number;
  vcpu_count?: number;
}

// Response types
export interface CommandSubmissionResponse {
  command_id: string;
}

export interface OutputFileMetadata {
  bitrate_audio_kb?: number;
  bitrate_video_kb?: number;
  codec?: string;
  duration?: number;
  file_format?: string;
  file_id: string;
  file_type: string;
  frame_rate?: number;
  height?: number;
  is_varying_frame_rate?: boolean;
  mime_type: string;
  pixel_format?: string;
  size_mbytes: number;
  storage_url: string;
  timebase?: string;
  width?: number;
}

export interface PollCommandResponse {
  command_id: string;
  status: 'QUEUED' | 'PROCESSING' | 'PREPARED_FFMPEG_COMMAND' | 'FAILED' | 'SUCCESS';
  command_type: 'FFMPEG_COMMAND' | 'FFMPEG_CHAINED_COMMANDS';
  original_request: RunFFmpegCommandRequest | RunChainedFFmpegCommandsRequest;
  error_status?: string | null;
  error_message?: string | null;
  total_processing_seconds?: number | null;
  ffmpeg_command_run_seconds?: number | null;
  vcpu_count?: number | null;
  output_files?: Record<string, OutputFileMetadata> | null;
}
