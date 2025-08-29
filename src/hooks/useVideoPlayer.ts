import { useState, useRef, useEffect, useCallback } from 'react';
import { VideoNode } from '../types/canva';

export const useVideoPlayer = (currentVideoNode: VideoNode | null) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const animRef = useRef<number | null>(null);

    useEffect(() => {
        if (!currentVideoNode) return;

        // Create video element
        const video = document.createElement('video');
        video.src = currentVideoNode.src;
        video.crossOrigin = 'anonymous';
        video.loop = false;
        video.muted = false;
        videoRef.current = video;

        return () => {
            if (animRef.current) {
                cancelAnimationFrame(animRef.current);
                animRef.current = null;
            }
            if (videoRef.current) {
                videoRef.current.pause();
                videoRef.current.src = '';
                videoRef.current.load();
                videoRef.current = null;
            }
        };
    }, [currentVideoNode?.id]);

    const startAnimation = useCallback((layer: any) => {
        if (animRef.current) return;

        const animate = () => {
            if (layer) layer.batchDraw();
            animRef.current = requestAnimationFrame(animate);
        };
        animRef.current = requestAnimationFrame(animate);
    }, []);

    const stopAnimation = useCallback(() => {
        if (animRef.current) {
            cancelAnimationFrame(animRef.current);
            animRef.current = null;
        }
    }, []);

    const play = useCallback(() => {
        videoRef.current?.play();
    }, []);

    const pause = useCallback(() => {
        videoRef.current?.pause();
    }, []);

    const stop = useCallback(() => {
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    }, []);

    return {
        videoElement: videoRef.current,
        play,
        pause,
        stop,
        startAnimation,
        stopAnimation,
    };
};