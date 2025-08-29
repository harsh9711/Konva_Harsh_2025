import { useState, useCallback } from 'react';
  import { loadHTMLImage, fileToDataURL, createObjectURL } from '../utils/file';
import { SceneNode, CANVAS_CONFIG, TextNode, NODE_KIND, ImageNode, VideoNode } from '../types/canva';
import { makeId } from '../utils/canva';

interface UseCanvasStateReturn {
  nodes: SceneNode[];
  selectedId: string | null;
  canvasSize: { width: number; height: number };
  setNodes: React.Dispatch<React.SetStateAction<SceneNode[]>>;
  setSelectedId: React.Dispatch<React.SetStateAction<string | null>>;
  setCanvasSize: React.Dispatch<React.SetStateAction<{ width: number; height: number }>>;
  addText: (text: string) => void;
  addImageFromUrl: (url: string) => Promise<void>;
  addImageFromFile: (file: File) => Promise<void>;
  addVideoFromUrl: (url: string) => void;
  addVideoFromFile: (file: File) => void;
  updateNode: (id: string, patch: Partial<SceneNode>) => void;
  removeNode: (id: string) => void;
  moveNode: (id: string, dx: number, dy: number) => void;
  bringForward: (id: string) => void;
  sendBackward: (id: string) => void;
  selectedNode: SceneNode | null;
}

export const useCanvasState = (
  pushHistory: (nodes: SceneNode[]) => void
): UseCanvasStateReturn => {
  const [nodes, setNodes] = useState<SceneNode[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [canvasSize, setCanvasSize] = useState<{ width: number; height: number }>(CANVAS_CONFIG.DEFAULT_SIZE);

  const selectedNode = nodes.find((n) => n.id === selectedId) || null;

  const addText = useCallback((text: string) => {
    if (!text.trim()) return;
    
    const node: TextNode = {
      id: makeId(),
      kind: NODE_KIND.TEXT,
      x: 100,
      y: 80,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      zIndex: nodes.length,
      draggable: true,
      text: text.trim(),
      fontSize: CANVAS_CONFIG.DEFAULT_TEXT_SIZE,
      fill: '#1f2937',
      width: CANVAS_CONFIG.DEFAULT_TEXT_WIDTH,
    };
    
    const newNodes = [...nodes, node];
    setNodes(newNodes);
    pushHistory(newNodes);
    setSelectedId(node.id);
  }, [nodes, pushHistory]);

  const addImageFromUrl = useCallback(async (url: string) => {
    if (!url.trim()) return;
    
    try {
      const img = await loadHTMLImage(url.trim());
      const node: ImageNode = {
        id: makeId(),
        kind: NODE_KIND.IMAGE,
        x: 120,
        y: 120,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
        zIndex: nodes.length,
        draggable: true,
        src: url.trim(),
        width: Math.min(img.naturalWidth, CANVAS_CONFIG.DEFAULT_IMAGE_MAX_WIDTH),
        height: Math.min(img.naturalHeight, CANVAS_CONFIG.DEFAULT_IMAGE_MAX_HEIGHT),
      };
      
      const newNodes = [...nodes, node];
      setNodes(newNodes);
      pushHistory(newNodes);
      setSelectedId(node.id);
    } catch (error) {
      throw new Error('Failed to load image from URL');
    }
  }, [nodes, pushHistory]);

  const addImageFromFile = useCallback(async (file: File) => {
    try {
      const dataUrl = await fileToDataURL(file);
      const img = await loadHTMLImage(dataUrl);
      const node: ImageNode = {
        id: makeId(),
        kind: NODE_KIND.IMAGE,
        x: 140,
        y: 160,
        rotation: 0,
        scaleX: 1,
        scaleY: 1,
        zIndex: nodes.length,
        draggable: true,
        src: dataUrl,
        width: Math.min(img.naturalWidth, CANVAS_CONFIG.DEFAULT_IMAGE_MAX_WIDTH),
        height: Math.min(img.naturalHeight, CANVAS_CONFIG.DEFAULT_IMAGE_MAX_HEIGHT),
      };
      
      const newNodes = [...nodes, node];
      setNodes(newNodes);
      pushHistory(newNodes);
      setSelectedId(node.id);
    } catch (error) {
      throw new Error('Failed to load image file');
    }
  }, [nodes, pushHistory]);

  const addVideoFromUrl = useCallback((url: string) => {
    if (!url.trim()) return;
    
    const node: VideoNode = {
      id: makeId(),
      kind: NODE_KIND.VIDEO,
      x: 160,
      y: 200,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      zIndex: nodes.length,
      draggable: true,
      src: url.trim(),
      width: CANVAS_CONFIG.DEFAULT_VIDEO_WIDTH,
      height: CANVAS_CONFIG.DEFAULT_VIDEO_HEIGHT,
    };
    
    const newNodes = [...nodes, node];
    setNodes(newNodes);
    pushHistory(newNodes);
    setSelectedId(node.id);
  }, [nodes, pushHistory]);

  const addVideoFromFile = useCallback((file: File) => {
    const objectUrl = createObjectURL(file);
    const node: VideoNode = {
      id: makeId(),
      kind: NODE_KIND.VIDEO,
      x: 160,
      y: 200,
      rotation: 0,
      scaleX: 1,
      scaleY: 1,
      zIndex: nodes.length,
      draggable: true,
      src: objectUrl,
      width: CANVAS_CONFIG.DEFAULT_VIDEO_WIDTH,
      height: CANVAS_CONFIG.DEFAULT_VIDEO_HEIGHT,
      _tempObjectUrl: true,
    };
    
    const newNodes = [...nodes, node];
    setNodes(newNodes);
    pushHistory(newNodes);
    setSelectedId(node.id);
  }, [nodes, pushHistory]);

  const updateNode = useCallback((id: string, patch: Partial<SceneNode>) => {
    setNodes((prev) => {
      const next = prev.map((n) => {
        if (n.id === id) {
          // Ensure the patch does not change the kind/type of the node
          return { ...n, ...patch } as SceneNode;
        }
        return n;
      });
      
      // Log node updates to console
      console.log('🔄 Node Updated:', {
        nodeId: id,
        changes: patch,
        timestamp: new Date().toISOString()
      });
      
      pushHistory(next as SceneNode[]);
      return next as SceneNode[];
    });
  }, [pushHistory]);

  const removeNode = useCallback((id: string) => {
    const newNodes = nodes.filter((n) => n.id !== id);
    
    // Log node removal to console
    console.log('🗑️ Node Removed:', {
      nodeId: id,
      timestamp: new Date().toISOString()
    });
    
    setNodes(newNodes);
    pushHistory(newNodes);
    setSelectedId(null);
  }, [nodes, pushHistory]);

  const moveNode = useCallback((id: string, dx: number, dy: number) => {
    setNodes((prev) => {
      const next = prev.map((n) => 
        n.id === id ? { ...n, x: n.x + dx, y: n.y + dy } : n
      );
      pushHistory(next);
      return next;
    });
  }, [pushHistory]);

  const bringForward = useCallback((id: string) => {
    const idx = nodes.findIndex((n) => n.id === id);
    if (idx < 0 || idx === nodes.length - 1) return;
    
    const newNodes = [...nodes];
    const [item] = newNodes.splice(idx, 1);
    newNodes.splice(idx + 1, 0, item);
    setNodes(newNodes);
    pushHistory(newNodes);
  }, [nodes, pushHistory]);

  const sendBackward = useCallback((id: string) => {
    const idx = nodes.findIndex((n) => n.id === id);
    if (idx <= 0) return;
    
    const newNodes = [...nodes];
    const [item] = newNodes.splice(idx, 1);
    newNodes.splice(idx - 1, 0, item);
    setNodes(newNodes);
    pushHistory(newNodes);
  }, [nodes, pushHistory]);

  return {
    nodes,
    selectedId,
    canvasSize,
    setNodes,
    setSelectedId,
    setCanvasSize,
    addText,
    addImageFromUrl,
    addImageFromFile,
    addVideoFromUrl,
    addVideoFromFile,
    updateNode,
    removeNode,
    moveNode,
    bringForward,
    sendBackward,
    selectedNode,
  };
};