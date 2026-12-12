import InventoryRoundedIcon from '@mui/icons-material/InventoryRounded';
import ExtensionRoundedIcon from '@mui/icons-material/ExtensionRounded';
import StarsRoundedIcon from '@mui/icons-material/StarsRounded';
import SettingsSuggestRoundedIcon from '@mui/icons-material/SettingsSuggestRounded';

// Los textos viven en messages/{es,en}.json (namespace "about"): párrafos y forma de trabajar como claves 1..N.
// Acá van los íconos, los ids de los pilares y cuántas claves numeradas hay.
export const AboutData = {
  paragraphCount: 5,
  workStyleCount: 4,
  pillars: [
    { id: "arch", Icon: InventoryRoundedIcon },
    { id: "org", Icon: ExtensionRoundedIcon },
    { id: "perf", Icon: SettingsSuggestRoundedIcon },
    { id: "bp", Icon: StarsRoundedIcon },
  ],
};
