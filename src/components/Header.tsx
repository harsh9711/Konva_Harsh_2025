import React from 'react';
import { Save, FolderOpen, Undo, Redo, Download, Upload } from 'lucide-react';

interface HeaderProps {
    onSave: () => void;
    onLoad: () => void;
    onExport: () => void;
    onImport: () => void;
    onUndo: () => void;
    onRedo: () => void;
    canUndo: boolean;
    canRedo: boolean;
}

export const Header: React.FC<HeaderProps> = ({
    onSave,
    onLoad,
    onExport,
    onImport,
    onUndo,
    onRedo,
    canUndo,
    canRedo,
}) => {
    return (
        <header className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h1 className="text-2xl font-bold text-gray-900">Intellemo Studio</h1>
                    <div className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                        Canvas Editor
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* History Controls */}
                    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                        <button
                            className="p-2 rounded-md hover:bg-white hover:shadow-sm transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                            onClick={onUndo}
                            disabled={!canUndo}
                            title="Undo (Ctrl+Z)"
                        >
                            <Undo className="w-4 h-4" />
                        </button>
                        <button
                            className="p-2 rounded-md hover:bg-white hover:shadow-sm transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                            onClick={onRedo}
                            disabled={!canRedo}
                            title="Redo (Ctrl+Y)"
                        >
                            <Redo className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Save/Load */}
                    <div className="flex items-center gap-2">
                        <button
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200 font-medium"
                            onClick={onSave}
                            title="Save to Local Storage"
                        >
                            <Save className="w-4 h-4" />
                            Save
                        </button>
                        <button
                            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors duration-200 font-medium"
                            onClick={onLoad}
                            title="Load from Local Storage"
                        >
                            <FolderOpen className="w-4 h-4" />
                            Load
                        </button>

                        {/* Export/Import */}
                        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                            <button
                                className="flex items-center gap-1 px-3 py-2 hover:bg-white hover:shadow-sm rounded-md transition-all duration-200 text-sm font-medium"
                                onClick={onExport}
                                title="Export to Console & Download"
                            >
                                <Download className="w-3 h-3" />
                                Export
                            </button>
                            <button
                                className="flex items-center gap-1 px-3 py-2 hover:bg-white hover:shadow-sm rounded-md transition-all duration-200 text-sm font-medium"
                                onClick={onImport}
                                title="Import from JSON"
                            >
                                <Upload className="w-3 h-3" />
                                Import
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};