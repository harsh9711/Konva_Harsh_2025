import React from 'react';
import { Plus } from 'lucide-react';
 import { TextControls } from './ElementControls/TextControls';
 import { VideoControls } from './ElementControls/VideoControls';
import { SelectionControls } from './ElementControls/SelectionControls';
import { CanvasSize, SceneNode, VideoNode } from '../types/canva';
 import {   ImageControls } from './ElementControls/ImageControl';
import { CanvasSettings } from './ElementControls/CanvaSettings';
 
interface SidebarProps {
    selectedNode: SceneNode | null;
    canvasSize: CanvasSize;
    currentVideoNode: VideoNode | null;
    dragOver: boolean;
    onAddText: (text: string) => void;
    onAddImageFromUrl: (url: string) => Promise<void>;
    onAddImageFromFile: (file: File) => Promise<void>;
    onAddVideoFromUrl: (url: string) => void;
    onAddVideoFromFile: (file: File) => void;
    onUpdateNode: (patch: Partial<SceneNode>) => void;
    onMoveBy: (dx: number, dy: number) => void;
    onBringForward: () => void;
    onSendBackward: () => void;
    onRemove: () => void;
    onCanvasSizeChange: (size: CanvasSize) => void;
    onDragOver: (e: React.DragEvent) => void;
    onDragLeave: (e: React.DragEvent) => void;
    onDrop: (e: React.DragEvent) => void;
    onPlayVideo: () => void;
    onPauseVideo: () => void;
    onStopVideo: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
    selectedNode,
    canvasSize,
    currentVideoNode,
    dragOver,
    onAddText,
    onAddImageFromUrl,
    onAddImageFromFile,
    onAddVideoFromUrl,
    onAddVideoFromFile,
    onUpdateNode,
    onMoveBy,
    onBringForward,
    onSendBackward,
    onRemove,
    onCanvasSizeChange,
    onDragOver,
    onDragLeave,
    onDrop,
    onPlayVideo,
    onPauseVideo,
    onStopVideo,
}) => {
    return (
        <aside className="w-80 bg-white border-r border-gray-200 p-6 space-y-6 overflow-y-auto">
            {/* Add Elements */}
            <section className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add Elements
                </h2>

                <TextControls onAddText={onAddText} />

                <ImageControls
                    onAddImageFromUrl={onAddImageFromUrl}
                    onAddImageFromFile={onAddImageFromFile}
                    dragOver={dragOver}
                    onDragOver={onDragOver}
                    onDragLeave={onDragLeave}
                    onDrop={onDrop}
                />

                <VideoControls
                    onAddVideoFromUrl={onAddVideoFromUrl}
                    onAddVideoFromFile={onAddVideoFromFile}
                    currentVideoNode={currentVideoNode}
                    onPlay={onPlayVideo}
                    onPause={onPauseVideo}
                    onStop={onStopVideo}
                />
            </section>

            {/* Selection Controls */}
            <SelectionControls
                selectedNode={selectedNode}
                onBringForward={onBringForward}
                onSendBackward={onSendBackward}
                onMoveBy={onMoveBy}
                onRemove={onRemove}
                onUpdateNode={onUpdateNode}
            />

            {/* Canvas Settings */}
            <CanvasSettings
                canvasSize={canvasSize}
                onCanvasSizeChange={onCanvasSizeChange}
            />
        </aside>
    );
};