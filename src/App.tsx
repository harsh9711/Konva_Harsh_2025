import React, { useState, useEffect, useMemo } from 'react';
import { useCanvasHistory } from './hooks/useCanvasHistory';
import { useCanvasState } from './hooks/useCanvaState';
import "./index.css";
import { useVideoPlayer } from './hooks/useVideoPlayer';
import {
  saveCanvasToStorage,
  loadCanvasFromStorage,
  exportCanvasData,
  importCanvasData,
  clearStoredCanvas
} from './utils/storage';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CANVAS_CONFIG, NODE_KIND, SceneNode, VideoNode } from './types/canva';
import { Canvas } from './components/Canva';

export default function App() {
  const [dragOver, setDragOver] = useState(false);

  // Initialize canvas state with history
  const { pushHistory, undo, redo, canUndo, canRedo } = useCanvasHistory();

  const {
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
  } = useCanvasState(pushHistory);

  // Video player integration
  const currentVideoNode = useMemo(
    () => nodes.find((n): n is VideoNode => n.kind === NODE_KIND.VIDEO && n.id === selectedId) || null,
    [nodes, selectedId]
  );

  const { videoElement, play, pause, stop, startAnimation, stopAnimation } = useVideoPlayer(currentVideoNode);

  // Initialize canvas
  useEffect(() => {
    const initial: SceneNode[] = [];
    setNodes(initial);
    pushHistory(initial);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedId) return;

      if (['Backspace', 'Delete'].includes(e.key)) {
        e.preventDefault();
        removeNode(selectedId);
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        moveNode(selectedId, 0, -CANVAS_CONFIG.STEP);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        moveNode(selectedId, 0, CANVAS_CONFIG.STEP);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveNode(selectedId, -CANVAS_CONFIG.STEP, 0);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveNode(selectedId, CANVAS_CONFIG.STEP, 0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, removeNode, moveNode]);

  // Handle save/load
  const handleSave = () => {
    saveCanvasToStorage(nodes);

    // Enhanced success notification
    const elementCount = nodes.length;
    const message = `✅ Canvas saved successfully!\n\n📊 Saved ${elementCount} element${elementCount !== 1 ? 's' : ''}\n💾 Data stored in browser localStorage\n🔍 Check console for detailed logs`;
    alert(message);
  };

  const handleLoad = () => {
    const savedNodes = loadCanvasFromStorage();
    if (!savedNodes) {
      alert('❌ No saved canvas data found.\n\n💡 Create some elements and save first!');
      return;
    }

    setNodes(savedNodes);
    pushHistory(savedNodes);
    setSelectedId(null);

    const elementCount = savedNodes.length;
    const message = `✅ Canvas loaded successfully!\n\n📊 Loaded ${elementCount} element${elementCount !== 1 ? 's' : ''}\n🔍 Check console for detailed logs`;
    alert(message);
  };

  const handleExport = () => {
    const jsonData = exportCanvasData(nodes);

    // Create downloadable file
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `intellemo-canvas-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    const elementCount = nodes.length;
    const message = `📤 Canvas exported successfully!\n\n📊 Exported ${elementCount} element${elementCount !== 1 ? 's' : ''}\n💾 File downloaded to your computer\n🔍 Full data logged to console`;
    alert(message);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const jsonString = event.target?.result as string;
        const importedNodes = importCanvasData(jsonString);

        if (!importedNodes) {
          alert('❌ Failed to import canvas data.\n\n💡 Please check the file format and try again.');
          return;
        }

        setNodes(importedNodes);
        pushHistory(importedNodes);
        setSelectedId(null);

        const elementCount = importedNodes.length;
        const message = `📥 Canvas imported successfully!\n\n📊 Imported ${elementCount} element${elementCount !== 1 ? 's' : ''}\n🔍 Check console for detailed logs`;
        alert(message);
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleUndo = () => {
    const previousNodes = undo();
    if (previousNodes) {
      setNodes(previousNodes);
      setSelectedId(null);
    }
  };

  const handleRedo = () => {
    const nextNodes = redo();
    if (nextNodes) {
      setNodes(nextNodes);
      setSelectedId(null);
    }
  };

  // Drag and drop handlers
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    files.forEach((file) => {
      if (file.type.startsWith('image/')) {
        addImageFromFile(file);
      } else if (file.type.startsWith('video/')) {
        addVideoFromFile(file);
      }
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  // Selection controls
  const handleMoveBy = (dx: number, dy: number) => {
    if (selectedId) {
      moveNode(selectedId, dx, dy);
    }
  };

  const handleBringForward = () => {
    if (selectedId) {
      bringForward(selectedId);
    }
  };

  const handleSendBackward = () => {
    if (selectedId) {
      sendBackward(selectedId);
    }
  };

  const handleRemove = () => {
    if (selectedId) {
      removeNode(selectedId);
    }
  };

  const handleUpdateSelectedNode = (patch: Partial<SceneNode>) => {
    if (selectedId) {
      updateNode(selectedId, patch);
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 text-gray-900 flex flex-col">
      <Header
        onSave={handleSave}
        onLoad={handleLoad}
        onExport={handleExport}
        onImport={handleImport}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={canUndo}
        canRedo={canRedo}
      />

      <div className="flex-1 flex">
        <Sidebar
          selectedNode={selectedNode}
          canvasSize={canvasSize}
          currentVideoNode={currentVideoNode}
          dragOver={dragOver}
          onAddText={addText}
          onAddImageFromUrl={addImageFromUrl}
          onAddImageFromFile={addImageFromFile}
          onAddVideoFromUrl={addVideoFromUrl}
          onAddVideoFromFile={addVideoFromFile}
          onUpdateNode={handleUpdateSelectedNode}
          onMoveBy={handleMoveBy}
          onBringForward={handleBringForward}
          onSendBackward={handleSendBackward}
          onRemove={handleRemove}
          onCanvasSizeChange={setCanvasSize}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onPlayVideo={play}
          onPauseVideo={pause}
          onStopVideo={stop}
        />

        <Canvas
          nodes={nodes}
          selectedId={selectedId}
          canvasSize={canvasSize}
          currentVideoNode={currentVideoNode}
          videoElement={videoElement}
          onSelect={setSelectedId}
          onUpdateNode={updateNode}
          onStartVideoAnimation={startAnimation}
        />
      </div>
    </div>
  );
}