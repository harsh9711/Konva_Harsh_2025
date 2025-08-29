import { SceneNode } from "../types/canva";
import { sanitizeForSerialization } from "./canva";

const STORAGE_KEY = 'intellemo-konva-scene';

export const saveCanvasToStorage = (nodes: SceneNode[]): void => {
    const payload = sanitizeForSerialization(nodes);
    const jsonString = JSON.stringify(payload, null, 2);

    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

    // Log to console for debugging
    console.group('🎨 Canvas Save Operation');
    console.log('📊 Canvas Data Saved:', {
        timestamp: new Date().toISOString(),
        elementCount: payload.length,
        elements: payload.map(node => ({
            id: node.id,
            type: node.kind,
            position: { x: node.x, y: node.y }
        }))
    });
    console.log('💾 Raw JSON Data:');
    console.log(jsonString);
    console.groupEnd();
};

export const loadCanvasFromStorage = (): SceneNode[] | null => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        console.warn('⚠️ No saved canvas data found in localStorage');
        return null;
    }

    try {
        const parsed = JSON.parse(raw);

        // Log to console for debugging
        console.group('🎨 Canvas Load Operation');
        interface LoadedElementInfo {
            id: string;
            type: string;
            position: { x: number; y: number };
        }

        interface CanvasDataLoadedLog {
            timestamp: string;
            elementCount: number;
            elements: LoadedElementInfo[];
        }

        const loadedLog: CanvasDataLoadedLog = {
            timestamp: new Date().toISOString(),
            elementCount: parsed.length,
            elements: parsed.map((node: SceneNode): LoadedElementInfo => ({
            id: node.id,
            type: node.kind,
            position: { x: node.x, y: node.y }
            }))
        };

        console.log('📊 Canvas Data Loaded:', loadedLog);
        console.log('💾 Raw JSON Data:');
        console.log(JSON.stringify(parsed, null, 2));
        console.groupEnd();

        return parsed;
    } catch (error) {
        console.error('Failed to parse saved canvas data:', error);
        console.error('Raw data that failed to parse:', raw);
        return null;
    }
};

export const hasStoredCanvas = (): boolean => {
    const hasData = localStorage.getItem(STORAGE_KEY) !== null;
    console.log('🔍 Checking for stored canvas data:', hasData);
    return hasData;
};

export const exportCanvasData = (nodes: SceneNode[]): string => {
    const payload = sanitizeForSerialization(nodes);
    const jsonString = JSON.stringify(payload, null, 2);

    console.group('📤 Canvas Export Operation');
    console.log('📊 Exported Canvas Data:', {
        timestamp: new Date().toISOString(),
        elementCount: payload.length,
        dataSize: `${(jsonString.length / 1024).toFixed(2)} KB`
    });
    console.log('💾 Exported JSON:');
    console.log(jsonString);
    console.groupEnd();

    return jsonString;
};

export const importCanvasData = (jsonString: string): SceneNode[] | null => {
    try {
        const parsed = JSON.parse(jsonString);

        console.group('📥 Canvas Import Operation');
        console.log('📊 Imported Canvas Data:', {
            timestamp: new Date().toISOString(),
            elementCount: parsed.length,
            dataSize: `${(jsonString.length / 1024).toFixed(2)} KB`
        });
        console.log('💾 Imported JSON:');
        console.log(JSON.stringify(parsed, null, 2));
        console.groupEnd();

        return parsed;
    } catch (error) {
        console.error('❌ Failed to import canvas data:', error);
        console.error('Raw import data:', jsonString);
        return null;
    }
};

export const clearStoredCanvas = (): void => {
    localStorage.removeItem(STORAGE_KEY);
    console.log('🗑️ Canvas data cleared from localStorage');
};