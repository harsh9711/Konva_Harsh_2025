import React, { useRef, useEffect } from 'react';
import { Stage, Layer, Rect } from 'react-konva';
import { SceneNodeComponent } from './SceneNode';
import { SceneNode, CanvasSize, VideoNode } from '../types/canva';

interface CanvasProps {
    nodes: SceneNode[];
    selectedId: string | null;
    canvasSize: CanvasSize;
    currentVideoNode: VideoNode | null;
    videoElement: HTMLVideoElement | null;
    onSelect: (id: string | null) => void;
    onUpdateNode: (id: string, patch: Partial<SceneNode>) => void;
    onStartVideoAnimation: (layer: any) => void;
}

export const Canvas: React.FC<CanvasProps> = ({
    nodes,
    selectedId,
    canvasSize,
    currentVideoNode,
    videoElement,
    onSelect,
    onUpdateNode,
    onStartVideoAnimation,
}) => {
    const stageRef = useRef<any>(null);

    // Start video animation when video is playing
    useEffect(() => {
        if (currentVideoNode && videoElement) {
            const layer = stageRef.current?.getLayers?.()?.[0];
            if (layer) {
                onStartVideoAnimation(layer);
            }
        }
    }, [currentVideoNode?.id, videoElement, onStartVideoAnimation]);

    const selectedNode = nodes.find((n) => n.id === selectedId) || null;

    return (
        <main className="flex-1 p-6">
            <div className="rounded-2xl h-full">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                        <h3 className="text-lg font-semibold text-gray-900">Canvas</h3>
                        <div className="text-sm text-gray-500 font-mono">
                            {canvasSize.width} × {canvasSize.height}
                        </div>
                        {selectedNode && (
                            <div className="text-sm bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-medium">
                                {selectedNode.kind} selected
                            </div>
                        )}
                    </div>
                    <div className="text-sm text-gray-500">
                        {nodes.length} element{nodes.length !== 1 ? 's' : ''}
                    </div>
                </div>

                <div className="overflow-auto border-2 border-gray-100 rounded-xl bg-gray-50 p-4">
                    <div className="inline-block shadow-lg">
                        <Stage
                            ref={stageRef}
                            width={canvasSize.width}
                            height={canvasSize.height}
                            className="bg-white rounded-lg"
                            onMouseDown={(e) => {
                                const clickedEmpty = e.target === e.target.getStage();
                                if (clickedEmpty) onSelect(null);
                            }}
                        >
                            <Layer>
                                {/* Canvas background */}
                                <Rect
                                    x={0}
                                    y={0}
                                    width={canvasSize.width}
                                    height={canvasSize.height}
                                    fill="#ffffff"
                                    listening={false}
                                    shadowColor="rgba(0,0,0,0.1)"
                                    shadowBlur={4}
                                    shadowOffsetX={0}
                                    shadowOffsetY={2}
                                />

                                {nodes.map((node) => (
                                    <SceneNodeComponent
                                        key={node.id}
                                        node={node}
                                        isSelected={selectedId === node.id}
                                        onSelect={() => onSelect(node.id)}
                                        onChange={(patch) => onUpdateNode(node.id, patch)}
                                        videoEl={selectedId === node.id && node.kind === 'video' ? videoElement : null}
                                    />
                                ))}
                            </Layer>
                        </Stage>
                    </div>
                </div>

                <div className="mt-4 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
                    <strong>Tips:</strong> Click to select elements • Drag handles to resize/rotate • Use keyboard arrows to nudge • Press Delete to remove • Double-click text to edit
                </div>
            </div>
        </main>
    );
};