import React, { useRef, useEffect, useState } from 'react';
import { Image as KonvaImage, Text as KonvaText, Transformer } from 'react-konva';
 import { loadHTMLImage } from '../utils/file';
import { ImageNode, NODE_KIND, SceneNode, TextNode, VideoNode } from '../types/canva';

interface SceneNodeProps {
    node: SceneNode;
    isSelected: boolean;
    onSelect: () => void;
    onChange: (patch: Partial<SceneNode>) => void;
    videoEl: HTMLVideoElement | null;
}

export const SceneNodeComponent: React.FC<SceneNodeProps> = ({
    node,
    isSelected,
    onSelect,
    onChange,
    videoEl,
}) => {
    const shapeRef = useRef<any>(null);
    const trRef = useRef<any>(null);
    const [img, setImg] = useState<HTMLImageElement | undefined>(undefined);

    // Load image when node is image type
    useEffect(() => {
        if (node.kind === NODE_KIND.IMAGE) {
            const imageObj = new window.Image();
            imageObj.crossOrigin = 'anonymous';
            imageObj.onload = () => setImg(imageObj);
            imageObj.onerror = () => {
                console.error('Failed to load image:', (node as ImageNode).src);
            };
            imageObj.src = (node as ImageNode).src;
        }
    }, [node.kind, (node as ImageNode).src]);

    // Setup transformer when selected
    useEffect(() => {
        if (isSelected && trRef.current && shapeRef.current) {
            trRef.current.nodes([shapeRef.current]);
            trRef.current.getLayer().batchDraw();
        }
    }, [isSelected]);

    const commonProps = {
        x: node.x,
        y: node.y,
        rotation: node.rotation || 0,
        scaleX: node.scaleX ?? 1,
        scaleY: node.scaleY ?? 1,
        draggable: node.draggable,
        onClick: onSelect,
        onTap: onSelect,
        onDragEnd: (e: any) => onChange({ x: e.target.x(), y: e.target.y() }),
        onTransformEnd: () => {
            const n = shapeRef.current;
            const patch = {
                x: n.x(),
                y: n.y(),
                rotation: n.rotation(),
                scaleX: n.scaleX(),
                scaleY: n.scaleY(),
            };
            onChange(patch);
        },
    };

    const handleTextDoubleClick = (e: any) => {
        const stage = e.target.getStage();
        const textPosition = e.target.getAbsolutePosition();
        const textNode = node as TextNode;

        const area = document.createElement('textarea');
        document.body.appendChild(area);

        // Style the floating editor
        area.value = textNode.text;
        area.style.position = 'absolute';
        area.style.top = textPosition.y - 10 + 'px';
        area.style.left = textPosition.x - 10 + 'px';
        area.style.minWidth = e.target.width() + 20 + 'px';
        area.style.fontSize = textNode.fontSize + 'px';
        area.style.fontFamily = 'Inter, sans-serif';
        area.style.color = textNode.fill;
        area.style.lineHeight = '1.4';
        area.style.border = '1px solid #3b82f6';
        area.style.borderRadius = '8px';
        area.style.padding = '10px 12px';
        area.style.outline = 'none';
        area.style.resize = 'none';
        area.style.background = 'rgba(245, 245, 255, 0.95)';
        area.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
        area.style.zIndex = '1000';
        area.style.transition = 'all 0.2s ease';

        // Focus effects
        area.addEventListener('focus', () => {
            area.style.borderColor = '#2563eb';
            area.style.boxShadow = '0 6px 14px rgba(37, 99, 235, 0.25)';
        });

        area.focus();

        // Auto resize
        const autoResize = () => {
            area.style.height = 'auto';
            area.style.height = area.scrollHeight + 'px';
        };
        area.addEventListener('input', autoResize);
        autoResize();

        // Finish editing
        let isFinished = false;
        const finishEditing = () => {
            if (isFinished) return;
            isFinished = true;
            onChange({ text: area.value });
            if (document.body.contains(area)) {
                document.body.removeChild(area);
            }
        };

        area.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter' && !ev.shiftKey) {
                ev.preventDefault();
                finishEditing();
            } else if (ev.key === 'Escape') {
                document.body.removeChild(area);
            }
        });

        area.addEventListener('blur', finishEditing);
    };

    let content = null;

    if (node.kind === NODE_KIND.IMAGE) {
        const imageNode = node as ImageNode;
        content = (
            <KonvaImage
                ref={shapeRef}
                image={img}
                {...commonProps}
                width={imageNode.width}
                height={imageNode.height}
                shadowColor={isSelected ? 'rgba(37, 99, 235, 0.3)' : 'transparent'}
                shadowBlur={isSelected ? 8 : 0}
                shadowOffsetX={0}
                shadowOffsetY={0}
            />
        );
    } else if (node.kind === NODE_KIND.TEXT) {
        const textNode = node as TextNode;
        content = (
            <KonvaText
                ref={shapeRef}
                text={textNode.text}
                fontSize={textNode.fontSize}
                fill={textNode.fill}
                width={textNode.width}
                padding={8}
                {...commonProps}
                shadowColor={isSelected ? 'rgba(37, 99, 235, 0.3)' : 'transparent'}
                shadowBlur={isSelected ? 4 : 0}
                shadowOffsetX={0}
                shadowOffsetY={0}
                onDblClick={handleTextDoubleClick}
            />
        );
    } else if (node.kind === NODE_KIND.VIDEO) {
        const videoNode = node as VideoNode;
        content = (
            <KonvaImage
                ref={shapeRef}
                image={videoEl ?? undefined}
                {...commonProps}
                width={videoNode.width}
                height={videoNode.height}
                shadowColor={isSelected ? 'rgba(37, 99, 235, 0.3)' : 'transparent'}
                shadowBlur={isSelected ? 8 : 0}
                shadowOffsetX={0}
                shadowOffsetY={0}
            />
        );
    }

    return (
        <>
            {content}
            {isSelected && (
                <Transformer
                    ref={trRef}
                    rotateEnabled={true}
                    enabledAnchors={['top-left', 'top-right', 'bottom-left', 'bottom-right']}
                    borderStroke="#2563eb"
                    borderStrokeWidth={2}
                    anchorFill="#2563eb"
                    anchorStroke="#ffffff"
                    anchorStrokeWidth={2}
                    anchorSize={8}
                    boundBoxFunc={(oldBox, newBox) => {
                        if (newBox.width < 20 || newBox.height < 20) return oldBox;
                        return newBox;
                    }}
                />
            )}
        </>
    );
};