import React from 'react';
import { Trash2 } from 'lucide-react';
 import { clearStoredCanvas } from '../../utils/storage';
import { CanvasSize } from '../../types/canva';

interface CanvasSettingsProps {
    canvasSize: CanvasSize;
    onCanvasSizeChange: (size: CanvasSize) => void;
}

export const CanvasSettings: React.FC<CanvasSettingsProps> = ({
    canvasSize,
    onCanvasSizeChange,
}) => {
    const handleClearStorage = () => {
       
    };

    return (
        <section className="space-y-4 border-t border-gray-200 pt-6">
            <h2 className="text-lg font-semibold text-gray-900">Canvas Settings</h2>
            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <h3 className="font-medium text-gray-900">Dimensions</h3>
                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">Width</label>
                        <input
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-center font-mono"
                            type="number"
                            value={canvasSize.width}
                            onChange={(e) => onCanvasSizeChange({
                                ...canvasSize,
                                width: Number(e.target.value || 0)
                            })}
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">Height</label>
                        <input
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-center font-mono"
                            type="number"
                            value={canvasSize.height}
                            onChange={(e) => onCanvasSizeChange({
                                ...canvasSize,
                                height: Number(e.target.value || 0)
                            })}
                        />
                    </div>
                </div>
            </div>

            {/* Storage Management */}
            <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                <h3 className="font-medium text-gray-900">Storage</h3>
                <button
                    className="flex items-center gap-2 w-full justify-center px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors duration-200 font-medium text-sm"
                    onClick={handleClearStorage}
                >
                    <Trash2 className="w-3 h-3" />
                    Clear Saved Data
                </button>
                <p className="text-xs text-gray-500 text-center">
                    Removes all saved canvas data from browser storage
                </p>
            </div>
        </section>
    );
};