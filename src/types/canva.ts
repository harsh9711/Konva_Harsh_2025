export interface CanvasSize {
    width: number;
    height: number;
}

export interface BaseNode {
    id: string;
    kind: string;
    x: number;
    y: number;
    rotation: number;
    scaleX: number;
    scaleY: number;
    zIndex: number;
    draggable: boolean;
}

export interface ImageNode extends BaseNode {
    kind: 'image';
    src: string;
    width: number;
    height: number;
}

export interface TextNode extends BaseNode {
    kind: 'text';
    text: string;
    fontSize: number;
    fill: string;
    width: number;
}

export interface VideoNode extends BaseNode {
    kind: 'video';
    src: string;
    width: number;
    height: number;
    poster?: string;
    _tempObjectUrl?: boolean;
}

export type SceneNode = ImageNode | TextNode | VideoNode;

export const NODE_KIND = {
    IMAGE: 'image' as const,
    TEXT: 'text' as const,
    VIDEO: 'video' as const,
} as const;

export const CANVAS_CONFIG = {
    STEP: 20,
    MAX_HISTORY: 100,
    DEFAULT_SIZE: { width: 1200, height: 800 },
    MIN_ELEMENT_SIZE: 20,
    DEFAULT_TEXT_SIZE: 32,
    DEFAULT_IMAGE_MAX_WIDTH: 400,
    DEFAULT_IMAGE_MAX_HEIGHT: 300,
    DEFAULT_VIDEO_WIDTH: 480,
    DEFAULT_VIDEO_HEIGHT: 270,
    DEFAULT_TEXT_WIDTH: 300,
} as const;
