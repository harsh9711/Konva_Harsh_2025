import { SceneNode } from "../types/canva";

export const makeId = (): string => Math.random().toString(36).slice(2, 9);

export const deepClone = <T>(obj: T): T => JSON.parse(JSON.stringify(obj));

export const fileToDataURL = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};

export const loadHTMLImage = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
};

export const saveCanvasToStorage = (nodes: SceneNode[]) => {
    const payload = nodes.map((n) => {
        const { _tempObjectUrl, ...rest } = n as any;
        return rest;
    });
    localStorage.setItem("marketing-canvas-scene", JSON.stringify(payload));
};

export const loadCanvasFromStorage = (): SceneNode[] | null => {
    const raw = localStorage.getItem("marketing-canvas-scene");
    if (!raw) return null;
    return JSON.parse(raw);
};

export const sanitizeForSerialization = (nodes: SceneNode[]): SceneNode[] => {
    return nodes.map((n) => {
        const { _tempObjectUrl, ...rest } = n as any;
        return rest;
    });
};