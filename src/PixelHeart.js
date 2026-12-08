const rows = [
  ' ##   ## ',
  '#### ####',
  '#########',
  '#########',
  ' ####### ',
  '  #####  ',
  '   ###   ',
  '    #    ',
];

export default function PixelHeart() {
  return (
    <svg className="heart" viewBox="0 0 9 8" shapeRendering="crispEdges" aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row].map((pixel, x) => pixel === '#' && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />)
      )}
    </svg>
  );
}
