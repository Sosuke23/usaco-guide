import ChristmasTree from './ChristmasTree';
import LogoSquare from './LogoSquare';

export default function Logo({
  treeClassName = 'h-9 w-auto shrink-0',
}: {
  treeClassName?: string;
}): JSX.Element {
  return (
    <div className="flex flex-nowrap items-center space-x-2 whitespace-nowrap">
      <div className="h-9 w-9 shrink-0">
        <LogoSquare />
      </div>
      <span className="text-xl font-bold tracking-tight text-black dark:text-gray-300">
        USACO Guide
      </span>
<<<<<<< HEAD
      <ChristmasTree className="h-8 w-auto shrink-0" />
=======
      <ChristmasTree className={treeClassName} />
>>>>>>> 2e66fd22e3f2f0f290db0a82b690cc5ab0bdaa34
    </div>
  );
}
