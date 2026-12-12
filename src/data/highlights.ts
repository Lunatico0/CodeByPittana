import CodeRoundedIcon from '@mui/icons-material/CodeRounded';
import RocketLaunchRoundedIcon from '@mui/icons-material/RocketLaunchRounded';
import SearchIcon from '@mui/icons-material/Search';
import type { ElementType } from 'react';

// Los textos viven en messages/{es,en}.json (namespace "highlights"), bajo items.<id>.
export const HighlightsData: { id: string; Icon: ElementType }[] = [
  { id: 'discovery', Icon: SearchIcon },
  { id: 'testing', Icon: CodeRoundedIcon },
  { id: 'delivery', Icon: RocketLaunchRoundedIcon },
];
