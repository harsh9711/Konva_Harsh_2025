import React, { useState } from 'react';
import { Video, Upload, Play, Pause, Square } from 'lucide-react';
import { VideoNode } from '../../types/canva';
 
interface VideoControlsProps {
    onAddVideoFromUrl: (url: string) => void;
    onAddVideoFromFile: (file: File) => void;
    currentVideoNode: VideoNode | null;
    onPlay: () => void;
    onPause: () => void;
    onStop: () => void;
}

export const VideoControls: React.FC<VideoControlsProps> = ({
    onAddVideoFromUrl,
    onAddVideoFromFile,
    currentVideoNode,
    onPlay,
    onPause,
    onStop,
}) => {
    const [videoUrl, setVideoUrl] = useState('');

    const handleAddVideo = () => {
        if (!videoUrl.trim()) return;
        onAddVideoFromUrl(videoUrl);
        setVideoUrl('');
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onAddVideoFromFile(file);
        }
    };

    return (
        <div className="bg-gray-50 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-gray-600" />
                <h3 className="font-medium text-gray-900">Video</h3>
            </div>
            <div className="flex gap-2">
                <input
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    placeholder="Video URL (MP4)"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddVideo()}
                />
                <button
                    className="px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-lg transition-colors duration-200 font-medium disabled:opacity-50"
                    onClick={handleAddVideo}
                    disabled={!videoUrl.trim()}
                >
                    Add
                </button>
            </div>
            <div className="relative">
                <input
                    type="file"
                    accept="video/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="border-2 border-dashed border-gray-300 hover:border-gray-400 rounded-lg p-3 text-center transition-colors duration-200">
                    <Upload className="w-5 h-5 mx-auto mb-1 text-gray-400" />
                    <div className="text-sm text-gray-600">Drop video or click to upload</div>
                </div>
            </div>

            {currentVideoNode && (
                <>
                    <div className="flex gap-2 pt-2">
                        <button
                            className="flex items-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
                            onClick={onPlay}
                        >
                            <Play className="w-3 h-3" />
                            Play
                        </button>
                        <button
                            className="flex items-center gap-1 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
                            onClick={onPause}
                        >
                            <Pause className="w-3 h-3" />
                            Pause
                        </button>
                        <button
                            className="flex items-center gap-1 px-3 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-colors duration-200 text-sm font-medium"
                            onClick={onStop}
                        >
                            <Square className="w-3 h-3" />
                            Stop
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 bg-blue-50 p-2 rounded-lg">
                        Video controls are active for the selected video layer
                    </p>
                </>
            )}
        </div>
    );
};