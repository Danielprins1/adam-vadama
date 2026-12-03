import {
  Sunrise, Shovel, Utensils, Users, Map, Plane, PartyPopper, Sparkles, Sun, Footprints, Flag, Star,
  Bus, Moon, Waves, Palette, Landmark, Mountain, Sunset, Flame, BedDouble, Compass,
  type LucideIcon,
} from 'lucide-react';
import type { IconKey } from '../data/agenda';

/** One line-icon set (Lucide) everywhere, 1.75 stroke. */
export const ICON_PROPS = { strokeWidth: 1.75, absoluteStrokeWidth: false } as const;

export const AGENDA_ICONS: Record<IconKey, LucideIcon> = {
  sunrise: Sunrise, work: Shovel, meal: Utensils, group: Users, trip: Map, plane: Plane,
  party: PartyPopper, sparkles: Sparkles, free: Sun, walk: Footprints, flag: Flag, star: Star,
  bus: Bus, sleep: Moon, waves: Waves, palette: Palette, landmark: Landmark, mountain: Mountain,
  sunset: Sunset, flame: Flame, bed: BedDouble, compass: Compass,
};
