import { useState, useCallback } from 'react';
import { deepClone } from '../utils/canva';
import { SceneNode, CANVAS_CONFIG } from '../types/canva';
  
export const useCanvasHistory = (initialNodes: SceneNode[] = []) => {
    const [history, setHistory] = useState<SceneNode[][]>([deepClone(initialNodes)]);
    const [historyIndex, setHistoryIndex] = useState(0);

    const pushHistory = useCallback((newNodes: SceneNode[]) => {
        const snapshot = deepClone(newNodes);
        const nextHistory = [...history.slice(0, historyIndex + 1), snapshot]
            .slice(-CANVAS_CONFIG.MAX_HISTORY);
        const nextIndex = nextHistory.length - 1;

        // Log history changes to console
        console.log('📚 History Updated:', {
            action: 'push',
            elementCount: newNodes.length,
            historyLength: nextHistory.length,
            currentIndex: nextIndex,
            timestamp: new Date().toISOString()
        });

        setHistory(nextHistory);
        setHistoryIndex(nextIndex);
    }, [history, historyIndex]);

    const applyHistoryIndex = useCallback((idx: number): SceneNode[] | null => {
        if (idx < 0 || idx >= history.length) return null;

        const action = idx < historyIndex ? 'undo' : 'redo';
        console.log(`⏪ History ${action.toUpperCase()}:`, {
            fromIndex: historyIndex,
            toIndex: idx,
            elementCount: history[idx].length,
            timestamp: new Date().toISOString()
        });

        setHistoryIndex(idx);
        return deepClone(history[idx]);
    }, [history]);

    const undo = useCallback(() => {
        return applyHistoryIndex(historyIndex - 1);
    }, [applyHistoryIndex, historyIndex]);

    const redo = useCallback(() => {
        return applyHistoryIndex(historyIndex + 1);
    }, [applyHistoryIndex, historyIndex]);

    const canUndo = historyIndex > 0;
    const canRedo = historyIndex < history.length - 1;

    return {
        pushHistory,
        undo,
        redo,
        canUndo,
        canRedo,
    };
};