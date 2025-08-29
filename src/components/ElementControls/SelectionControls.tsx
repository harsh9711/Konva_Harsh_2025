import React from 'react';
import {
    ChevronUp,
    ChevronDown,
    ArrowUp,
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    Trash2
} from 'lucide-react';
import { SceneNode } from '../../types/canva';
import { CANVAS_CONFIG, TextNode } from '../../types/canva'; 
interface SelectionControlsProps {
    selectedNode: SceneNode | null;
    onBringForward: () => void;
    onSendBackward: () => void;
    onMoveBy: (dx: number, dy: number) => void;
    onRemove: () => void;
    onUpdateNode: (patch: Partial<SceneNode>) => void;
}

export const SelectionControls: React.FC<SelectionControlsProps> = ({
    selectedNode,
    onBringForward,
    onSendBackward,
    onMoveBy,
    onRemove,
    onUpdateNode,
}) => {
    if (!selectedNode) return null;

    return (
        <section className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Selection Controls</h2>

            {/* Layer Order */}
            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <h3 className="font-medium text-gray-900">Layer Order</h3>
                <div className="flex gap-2">
                    <button
                        className="flex items-center gap-1 flex-1 justify-center px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors duration-200 text-sm font-medium"
                        onClick={onBringForward}
                    >
                        <ChevronUp className="w-4 h-4" />
                        Forward
                    </button>
                    <button
                        className="flex items-center gap-1 flex-1 justify-center px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors duration-200 text-sm font-medium"
                        onClick={onSendBackward}
                    >
                        <ChevronDown className="w-4 h-4" />
                        Backward
                    </button>
                </div>
            </div>

            {/* Position Controls */}
            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <h3 className="font-medium text-gray-900">Position</h3>
                <div className="grid grid-cols-3 gap-1 max-w-24 mx-auto">
                    <div></div>
                    <button
                        className="p-2 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors duration-200"
                        onClick={() => onMoveBy(0, -CANVAS_CONFIG.STEP)}
                        title="Move up"
                    >
                        <ArrowUp className="w-4 h-4" />
                    </button>
                    <div></div>
                    <button
                        className="p-2 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors duration-200"
                        onClick={() => onMoveBy(-CANVAS_CONFIG.STEP, 0)}
                        title="Move left"
                    >
                        <ArrowLeft className="w-4 h-4" />
                    </button>
                    <div className="p-2 bg-gray-200 border border-gray-300 rounded-lg"></div>
                    <button
                        className="p-2 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors duration-200"
                        onClick={() => onMoveBy(CANVAS_CONFIG.STEP, 0)}
                        title="Move right"
                    >
                        <ArrowRight className="w-4 h-4" />
                    </button>
                    <div></div>
                    <button
                        className="p-2 bg-white hover:bg-gray-100 border border-gray-300 rounded-lg transition-colors duration-200"
                        onClick={() => onMoveBy(0, CANVAS_CONFIG.STEP)}
                        title="Move down"
                    >
                        <ArrowDown className="w-4 h-4" />
                    </button>
                    <div></div>
                </div>
                <div className="text-xs text-gray-500 text-center">
                    Use arrow keys for keyboard navigation
                </div>
            </div>

            {/* Text Properties */}
            {selectedNode.kind === 'text' && (
                <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                    <h3 className="font-medium text-gray-900">Text Properties</h3>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-600">Font Size</label>
                        <div className="flex items-center gap-3">
                            <input
                                type="range"
                                min={12}
                                max={120}
                                value={(selectedNode as TextNode).fontSize}
                                onChange={(e) => onUpdateNode({ fontSize: Number(e.target.value) })}
                                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                            />
                            <span className="text-sm font-mono text-gray-700 min-w-[3rem] text-right">
                                {(selectedNode as TextNode).fontSize}px
                            </span>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-600">Color</label>
                        <input
                            type="color"
                            value={(selectedNode as TextNode).fill}
                            onChange={(e) => onUpdateNode({ fill: e.target.value })}
                            className="w-full h-8 rounded-lg border border-gray-300 cursor-pointer"
                        />
                    </div>
                </div>
            )}

            {/* Delete */}
            <button
                className="flex items-center gap-2 w-full justify-center px-4 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl transition-colors duration-200 font-medium"
                onClick={onRemove}
            >
                <Trash2 className="w-4 h-4" />
                Delete Selected
            </button>
        </section>
    );
};