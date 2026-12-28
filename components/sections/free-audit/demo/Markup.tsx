import { cn } from "@/lib/utils";
import type { Box, DemoMeasure } from "./useDemoTargets";
import css from "./demo.module.css";

/** Corner size in demo.module.css. */
const CORNER = 14;

/**
 * How a problem is singled out: four corner marks travel to it and close
 * around it. Nothing else dims, so the page stays readable and the fix
 * happens in plain view.
 *
 * The one place that decides this. Another way of singling out gets the same
 * props and can replace it whole.
 */
export function Markup({ mark, measure }: { mark: Box | null; measure: DemoMeasure }) {
  // No mark (the verdict): the corners fade towards the middle.
  const b = mark ?? { x: measure.stage.w / 2, y: measure.stage.h / 2, w: CORNER * 2, h: CORNER * 2 };
  const right = b.x + b.w - CORNER;
  const bottom = b.y + b.h - CORNER;
  const corners: [string, number, number][] = [
    [css.tl, b.x, b.y],
    [css.tr, right, b.y],
    [css.bl, b.x, bottom],
    [css.br, right, bottom],
  ];

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {corners.map(([corner, x, y]) => (
        <span
          key={corner}
          className={cn(css.corner, corner)}
          style={{ transform: `translate(${Math.round(x)}px, ${Math.round(y)}px)`, opacity: mark ? 1 : 0 }}
        />
      ))}
    </div>
  );
}
