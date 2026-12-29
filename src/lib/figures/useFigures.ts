import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";
import { figures, type FigureName } from "@/lib/figures/figures";
import type { Point } from "@/lib/figures/flight";
import { createFigureScene, type FigureScene } from "@/lib/figures/scene";

const TAP_DISTANCE = 5;

type Drag = { x: number; y: number; travelled: number };

export function useFigures() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<FigureScene | null>(null);
  const dragRef = useRef<Drag | null>(null);
  const [figure, setFigure] = useState<FigureName>();
  const [caughtAt, setCaughtAt] = useState<Point>();

  useEffect(() => {
    if (!canvasRef.current) return;
    const scene = createFigureScene(canvasRef.current, figures, (point) => {
      setCaughtAt(point);
      setFigure(scene.showNext().name);
    });
    sceneRef.current = scene;
    return () => scene.destroy();
  }, []);

  const showNextFigure = () => setFigure(sceneRef.current?.showNext().name);
  const loosen = () => sceneRef.current?.loosen(true);
  const tighten = () => sceneRef.current?.loosen(false);
  const loosenForKeyboard = ({ currentTarget }: FocusEvent<HTMLElement>) => {
    if (currentTarget.matches(":focus-visible")) loosen();
  };

  const grab = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { x: event.clientX, y: event.clientY, travelled: 0 };
    sceneRef.current?.grab();
  };

  const drag = (event: PointerEvent<HTMLElement>) => {
    const last = dragRef.current;
    if (!last) return;
    const deltaX = event.clientX - last.x;
    const deltaY = event.clientY - last.y;
    const travelled = last.travelled + Math.hypot(deltaX, deltaY);
    dragRef.current = { x: event.clientX, y: event.clientY, travelled };
    sceneRef.current?.drag(deltaX, deltaY);
  };

  const drop = () => {
    dragRef.current = null;
    sceneRef.current?.release();
  };

  const release = () => {
    const wasTap = dragRef.current && dragRef.current.travelled < TAP_DISTANCE;
    drop();
    if (wasTap) showNextFigure();
  };

  return {
    canvasRef,
    figure,
    caughtAt,
    handle: { onPointerDown: grab, onPointerMove: drag, onPointerUp: release, onPointerCancel: drop },
    trigger: {
      onClick: showNextFigure,
      onPointerEnter: loosen,
      onPointerLeave: tighten,
      onFocus: loosenForKeyboard,
      onBlur: tighten,
    },
  };
}
